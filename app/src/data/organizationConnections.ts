// Whether the organization's Outlook and DocuSign connections exist and are active, through
// `LB | Organization connection status` (6afb01241a8e6965e9e8573d). It answers yes or no only:
// no token and no connection id reach the browser. Read each time Settings › Connectors opens.
import { useQuery } from '@tanstack/react-query'
import { useCallable } from './callable'
import { ORGANIZATION_CONNECTION_STATUS } from './callables'
import type { OrganizationStatus } from './connectors'

export function useOrganizationConnections(enabled: boolean) {
  const { call } = useCallable<OrganizationStatus, Record<string, never>>(
    ORGANIZATION_CONNECTION_STATUS,
    'The connections could not be checked.',
  )
  const status = useQuery({
    queryKey: ['organization-connections'],
    enabled,
    staleTime: 0,
    retry: 1,
    queryFn: () => call({}),
  })
  return {
    loading: status.isPending && status.fetchStatus !== 'idle',
    failed: status.isError,
    answer: status.data,
  }
}
