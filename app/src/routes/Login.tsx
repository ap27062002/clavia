import * as React from "react";
import { Link } from "react-router-dom";
import {
  useIdentityProviders,
  useIdentityProviderLogin,
} from "@unifyapps/app-builder-sdk";
import { ClaviaQuill } from "@/clavia/Quill";
import { AuthButton, AuthCard, AuthError, AuthField, AuthLayout, AuthLoading } from "@/routes/AuthLayout";
import { platformReason } from "@/routes/platformReason";
import { isWordPane, signInWithDialog } from "@/word/office";
import { resolveReturnTo, wordLanding } from "@/routes/returnTo";
import WordSignIn from "@/word/WordSignIn";
import GoogleDocsSignIn, { isGoogleDocsPane } from "@/gdocs/signIn/GoogleDocsSignIn";

// Login route — a template translation of the UnifyApps "login" interface page.
//
// It fetches the identity providers configured for ONE interface and renders the
// right sign-in surface per IDP type, then completes login via the SDK auth hooks:
//   • OPEN_ID / SAML         -> "SSO" buttons  (one click -> redirect)
//   • PASSWORD (non-OTP)     -> username + password form
//   • PASSWORD, provider OTP -> username-only form (OTP is sent, then verified elsewhere)
//
// The interface to load is identified by its interfaceId — the same value as the
// interface's sessionId, injected by the engine as build-time env
// (import.meta.env.VITE_APPLICATION_ID) and read from AppBuilderProvider's context.

type Mode = "sso" | "password" | "otp";

// The SDK doesn't re-export the IdentityProvider type from its root, so derive it
// from the hook's return type — one identity provider record.
type IdentityProvider = NonNullable<
  NonNullable<ReturnType<typeof useIdentityProviders>["data"]>["objects"]
>[number];

// Kept RELATIVE on purpose, and never a sign-in page (src/routes/returnTo.ts). The hook decides what
// each flow actually sends — absolute for SSO, relative for credentials, exactly as the platform's own
// login page does — and it validates this path is same-origin before prefixing the app's origin.
const loginReturnTo = () => resolveReturnTo(window.location.search, window.location.origin, import.meta.env.BASE_URL);

// The Word sign-in dialog opens this page as /login?idp=<provider>&returnTo=<base>word/signed-in.
function wordDialogIdp(): string | null {
  return new URLSearchParams(window.location.search).get("idp");
}

function wordDialogUrl(identityProviderId: string): string {
  const base = import.meta.env.BASE_URL;
  const params = new URLSearchParams({
    idp: identityProviderId,
    returnTo: `${base}word/signed-in`,
  });
  return `${window.location.origin}${base}login?${params}`;
}

const isSso = (idp: IdentityProvider) =>
  idp.type === "OPEN_ID" || idp.type === "SAML";
const isPassword = (idp: IdentityProvider) =>
  idp.type === "PASSWORD" && idp.configProvider !== "OTP";
const isOtp = (idp: IdentityProvider) =>
  idp.type === "PASSWORD" && idp.configProvider === "OTP";

// The header every view of this page shares: the quill, "Ask Clavia" and the tagline. The quill
// greets on arrival and writes while a sign-in is running (LB-779); once it has written, a
// failed attempt settles it back to idle rather than greeting again.
function CardHeading({ pending }: { pending: boolean }) {
  const [hasWorked, setHasWorked] = React.useState(false);
  if (pending && !hasWorked) setHasWorked(true);
  const state = pending ? "work" : hasWorked ? "idle" : "greet";
  return (
    <>
      <div className="lg-float">
        <ClaviaQuill tone="paper" className="lg-mark" state={state} then={state === "greet" ? "idle" : undefined} />
      </div>
      <h2 className="lg-title">
        Ask <em>Clavia</em>
      </h2>
      <p className="lg-tagline">Your Legal Brain that gets work done</p>
    </>
  );
}

// The boxes are off while a sign-in runs, so a refusal would leave the cursor nowhere: put it back
// in `id` once the try ends with a reason (dec.2026-11-14.login-boxes-off-while-signing-in).
function useFocusAfterRefusal(pending: boolean, error: string | undefined, id: string) {
  const wasPending = React.useRef(false);
  React.useEffect(() => {
    if (wasPending.current && !pending && error) document.getElementById(id)?.focus();
    wasPending.current = pending;
  }, [pending, error, id]);
}

const HELP = "New to Clavia? Ask your legal operations admin for access.";

// Continue's label, with the artifact's pen writing beside it while a sign-in runs.
function ContinueLabel({ pending }: { pending: boolean }) {
  if (!pending) return <>Continue</>;
  return (
    <>
      <svg className="lg-pen" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <g>
          <path d="M10.9 2.2C11.4 1.7 12.2 1.7 12.7 2.2L13.3 2.8C13.8 3.3 13.8 4.1 13.3 4.6L6.2 11.7 3.4 12.5 4.2 9.7Z" />
          <path d="M9.8 3.4l2.3 2.3" />
        </g>
      </svg>
      Signing in…
    </>
  );
}

export default function Login() {
  // The app's application / interface id — the SAME value as this build's code-builder
  // session id — reaches useIdentityProviders through AppBuilderProvider's context
  // (main.tsx passes interfaceId = import.meta.env.VITE_APPLICATION_ID, injected
  // by the engine at build time). It selects WHICH interface's sign-in providers
  // to load; never hardcode a literal id here.
  const { data, isLoading, isError } = useIdentityProviders();

  const { ssoIdps, passwordIdp, otpIdp } = React.useMemo(() => {
    // Only show ACTIVE providers — a deactivated IDP must never render a sign-in
    // surface. Treat a missing `active` flag as active (older records omit it).
    const objects = (data?.objects ?? []).filter(
      (p: IdentityProvider) => p.active !== false,
    );
    return {
      ssoIdps: objects.filter(isSso),
      passwordIdp: objects.find(isPassword),
      otpIdp: objects.find(isOtp),
    };
  }, [data]);

  // Default surface, derived during render (not in an effect, so there's no blank
  // frame): SSO first, then password, then OTP. null = no sign-in methods at all.
  const defaultMode: Mode | null = ssoIdps.length
    ? "sso"
    : passwordIdp
      ? "password"
      : otpIdp
        ? "otp"
        : null;

  // A user switch (Login-via-username / Back-to-login) overrides the default.
  const [override, setMode] = React.useState<Mode | null>(null);
  const mode = override ?? defaultMode;

  // Every provider type signs in through the same login data sources the platform's own login page
  // uses. Not POST /auth/login: that route forces returnTo to a relative path, and after an SSO
  // provider redirects back the platform replays that value as a Location header — where a relative
  // path resolves against the auth service and drops the user on <app>/auth/ instead of the app.
  const login = useIdentityProviderLogin();
  const returnTo = React.useMemo(loginReturnTo, []);
  const [dialogError, setDialogError] = React.useState<string>();
  // Set once a sign-in went through and the page is leaving: the call is no longer running, but
  // Continue keeps "Signing in…" until the next page opens, instead of flashing back (LB-868).
  // Never cleared: the page is replaced. A refusal never sets it.
  const [leaving, setLeaving] = React.useState(false);
  // The Word pane's own sign-in screen (LB-424). Once signed in it shows "Welcome back" while the
  // pane goes straight to the add-in (LB-484): no timer, which an unmounted screen would cancel,
  // and never a page outside /word, which shows the web app inside Word.
  const wordScreen = isWordPane() && !wordDialogIdp();
  const [wordSignedIn, setWordSignedIn] = React.useState(false);
  const openWordPane = React.useCallback((url: string | undefined) => {
    setWordSignedIn(true);
    window.location.replace(wordLanding(url, window.location.origin, import.meta.env.BASE_URL));
  }, []);

  const submitLogin = React.useCallback(
    (flow: Parameters<typeof login.mutate>[0]) => {
      // In the Word pane an identity provider will not load inside Word's frame, so SSO runs
      // in an Office dialog that comes back to /word/signed-in (src/word/office.ts).
      if (flow.type === "sso" && isWordPane() && !wordDialogIdp()) {
        setDialogError(undefined);
        signInWithDialog(wordDialogUrl(flow.identityProviderId))
          .then((signedIn) => {
            if (signedIn) openWordPane(returnTo);
          })
          .catch((error: Error) => setDialogError(error.message));
        return;
      }
      login.mutate(flow, {
        // replace, not href: the login page must not stay in history, or Back after signing in
        // lands the user on it again. Matches what every matrix login page's onSuccess script does.
        onSuccess: ({ redirectUrl }) => {
          // an OTP sign-in goes on to its code page, so only a finished sign-in opens the pane
          if (wordScreen && flow.type !== "otp") openWordPane(redirectUrl ?? returnTo);
          else if (redirectUrl) {
            setLeaving(true);
            window.location.replace(redirectUrl);
          }
        },
      });
    },
    [login, returnTo, wordScreen, openWordPane],
  );

  // Typing again clears what the last attempt said was wrong (LB-779, as the artifact does).
  const { error: loginError, reset: resetLogin } = login;
  const clearError = React.useCallback(() => {
    if (loginError) resetLogin();
    setDialogError(undefined);
  }, [loginError, resetLogin]);

  const errorMessage = isError
    ? "Sorry, we could not fetch the login details."
    : (platformReason(login.error) ?? dialogError);

  // Inside the Word sign-in dialog: start the provider the pane asked for, once.
  const startedDialogLogin = React.useRef(false);
  React.useEffect(() => {
    const idp = wordDialogIdp();
    if (!idp || startedDialogLogin.current || !ssoIdps.some((p: IdentityProvider) => p.id === idp)) return;
    startedDialogLogin.current = true;
    submitLogin({ type: "sso", identityProviderId: idp, returnTo });
  }, [ssoIdps, submitLogin, returnTo]);

  // The Google Docs sidebar's own sign-in screen (LB-1077): the Word pane's, with every sign-in in
  // a pop-up, since the sidebar is a frame where the session cookie is a third-party one.
  if (isGoogleDocsPane() && !wordDialogIdp()) {
    return isLoading ? (
      <main className="flex min-h-screen items-center justify-center">
        <AuthLoading />
      </main>
    ) : (
      <GoogleDocsSignIn
        passwordProvider={passwordIdp}
        otpProvider={otpIdp}
        ssoProviders={ssoIdps}
        error={isError ? errorMessage : undefined}
      />
    );
  }

  if (wordScreen && !isLoading) {
    return (
      <WordSignIn
        passwordProvider={passwordIdp}
        otpProvider={otpIdp}
        ssoProviders={ssoIdps}
        error={errorMessage}
        pending={login.isPending}
        signedIn={wordSignedIn}
        onPassword={(username, password) =>
          passwordIdp &&
          submitLogin({ type: "password", identityProviderId: passwordIdp.id!, returnTo, username, password })
        }
        onOtp={(username) => otpIdp && submitLogin({ type: "otp", identityProviderId: otpIdp.id!, returnTo, username })}
        onSso={(idp) => idp.id && submitLogin({ type: "sso", identityProviderId: idp.id, returnTo })}
      />
    );
  }

  // The Word sign-in dialog draws only the card (dec.2026-11-14.word-dialog-shows-only-the-card).
  const cardOnly = Boolean(wordDialogIdp());

  // The Word pane keeps a plain spinner while it loads: its own sign-in screen follows, not this page.
  if (isLoading && isWordPane() && !wordDialogIdp()) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <AuthLoading />
      </main>
    );
  }

  if (isLoading) {
    return (
      <AuthLayout cardOnly={cardOnly}>
        <AuthLoading />
      </AuthLayout>
    );
  }

  return (
    <AuthLayout cardOnly={cardOnly}>
      {mode === "sso" && (
        <SsoView
          idps={ssoIdps}
          hasUsernameLogin={Boolean(passwordIdp || otpIdp)}
          error={errorMessage}
          pending={login.isPending || leaving}
          onSelect={(idp) =>
            submitLogin({ type: "sso", identityProviderId: idp.id!, returnTo })
          }
          onUsernameLogin={() => {
            // the reason belongs to the view it was given on (dec.2026-11-14.login-reason-clears-on-view-switch)
            clearError();
            setMode(passwordIdp ? "password" : "otp");
          }}
        />
      )}

      {mode === "password" && passwordIdp && (
        <PasswordView
          idp={passwordIdp}
          error={errorMessage}
          pending={login.isPending || leaving}
          showBack={ssoIdps.length > 0}
          onBack={() => {
            clearError();
            setMode("sso");
          }}
          onEdit={clearError}
          onSubmit={(username, password) =>
            submitLogin({
              type: "password",
              identityProviderId: passwordIdp.id!,
              returnTo,
              username,
              password,
            })
          }
        />
      )}

      {mode === "otp" && otpIdp && (
        <OtpView
          error={errorMessage}
          pending={login.isPending || leaving}
          showBack={ssoIdps.length > 0}
          onBack={() => {
            clearError();
            setMode("sso");
          }}
          onEdit={clearError}
          onSubmit={(username) =>
            submitLogin({
              type: "otp",
              identityProviderId: otpIdp.id!,
              returnTo,
              username,
            })
          }
        />
      )}

      {mode === null && (
        <AuthCard>
          <CardHeading pending={false} />
          <AuthError message={errorMessage ?? "No sign-in methods are configured for this application."} />
        </AuthCard>
      )}
    </AuthLayout>
  );
}

function SsoView({
  idps,
  hasUsernameLogin,
  error,
  pending,
  onSelect,
  onUsernameLogin,
}: {
  idps: IdentityProvider[];
  hasUsernameLogin: boolean;
  error?: string;
  pending: boolean;
  onSelect: (idp: IdentityProvider) => void;
  onUsernameLogin: () => void;
}) {
  return (
    <AuthCard>
      <CardHeading pending={pending} />
      <AuthError message={error} />
      <div className="lg-stack">
        {idps.map((idp, index) => (
          <AuthButton key={idp.id} type="button" alt={index > 0} disabled={pending} onClick={() => onSelect(idp)}>
            {idp.iconUrl ? <img src={idp.iconUrl} alt="" /> : null}
            {(idp.uiConfig?.button?.value as string | undefined) ?? idp.name}
          </AuthButton>
        ))}
        {hasUsernameLogin && (
          <AuthButton type="button" alt disabled={pending} onClick={onUsernameLogin}>
            Login via Username
          </AuthButton>
        )}
      </div>
      <p className="lg-help">{HELP}</p>
    </AuthCard>
  );
}

function PasswordView({
  idp,
  error,
  pending,
  showBack,
  onBack,
  onEdit,
  onSubmit,
}: {
  idp: IdentityProvider;
  error?: string;
  pending: boolean;
  showBack: boolean;
  onBack: () => void;
  onEdit: () => void;
  onSubmit: (username: string, password: string) => void;
}) {
  const [username, setUsername] = React.useState("");
  const [password, setPassword] = React.useState("");
  // An empty box is named on Continue, rather than the pair being sent and called wrong.
  const [tried, setTried] = React.useState(false);
  const noUser = tried && !username.trim();
  const noPass = tried && !password;
  const usernameLabel = (idp.uiConfig?.form?.usernameLabel as string | undefined) ?? "Username";
  useFocusAfterRefusal(pending, error, "password");

  return (
    <form
      className="lg-card"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        setTried(true);
        if (!username.trim()) return document.getElementById("username")?.focus();
        if (!password) return document.getElementById("password")?.focus();
        onSubmit(username, password);
      }}
    >
      <CardHeading pending={pending} />
      <AuthError message={error} />
      <AuthField
        id="username"
        label={`${usernameLabel}*`}
        autoFocus
        autoComplete="username"
        placeholder={`Enter your ${usernameLabel.toLowerCase()}`}
        value={username}
        disabled={pending}
        error={noUser ? `Enter your ${usernameLabel.toLowerCase()}.` : undefined}
        onChange={(e) => {
          setUsername(e.target.value);
          onEdit();
        }}
      />
      <AuthField
        id="password"
        label="Password*"
        password
        autoComplete="current-password"
        placeholder="Enter your password"
        value={password}
        disabled={pending}
        error={noPass ? "Enter your password." : undefined}
        onChange={(e) => {
          setPassword(e.target.value);
          onEdit();
        }}
      />
      <Link to="/forgot-password" className="lg-link">
        Forgot password?
      </Link>
      <AuthButton pending={pending} disabled={pending}>
        <ContinueLabel pending={pending} />
      </AuthButton>
      {showBack ? <BackToLogin onBack={onBack} disabled={pending} /> : <p className="lg-help">{HELP}</p>}
    </form>
  );
}

function OtpView({
  error,
  pending,
  showBack,
  onBack,
  onEdit,
  onSubmit,
}: {
  error?: string;
  pending: boolean;
  showBack: boolean;
  onBack: () => void;
  onEdit: () => void;
  onSubmit: (username: string) => void;
}) {
  const [username, setUsername] = React.useState("");
  const [tried, setTried] = React.useState(false);
  const noUser = tried && !username.trim();
  useFocusAfterRefusal(pending, error, "otp-username");

  return (
    <form
      className="lg-card"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        setTried(true);
        if (!username.trim()) return document.getElementById("otp-username")?.focus();
        onSubmit(username);
      }}
    >
      <CardHeading pending={pending} />
      <AuthError message={error} />
      <AuthField
        id="otp-username"
        label="Username*"
        autoFocus
        autoComplete="username"
        placeholder="Enter your username"
        value={username}
        disabled={pending}
        error={noUser ? "Enter your username." : undefined}
        onChange={(e) => {
          setUsername(e.target.value);
          onEdit();
        }}
      />
      <AuthButton pending={pending} disabled={pending}>
        <ContinueLabel pending={pending} />
      </AuthButton>
      {showBack ? <BackToLogin onBack={onBack} disabled={pending} /> : <p className="lg-help">{HELP}</p>}
    </form>
  );
}

function BackToLogin({ onBack, disabled }: { onBack: () => void; disabled: boolean }) {
  return (
    <button type="button" onClick={onBack} disabled={disabled} className="lg-link center">
      ← Back to login
    </button>
  );
}
