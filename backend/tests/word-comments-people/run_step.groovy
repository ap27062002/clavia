// Runs one Groovy step of an exported automation offline: `groovy run_step.groovy <step.groovy> <bindings.json>`.
// The bindings are the step's parameters by name, as the platform passes them; the step's return value is printed as JSON.
import groovy.json.JsonOutput
import groovy.json.JsonSlurperClassic

// Groovy 5 and later read `aMap.properties` as the map's bean properties, where the platform's Groovy reads the key
// "properties" (a stored row is {id, properties}); the key is read here the platform's way
def code = new File(args[0]).text.replaceAll(/\b(\w+)\.properties\b/, '$1.get(\'properties\')')
def vars = new JsonSlurperClassic().parse(new File(args[1]))
def binding = new Binding()
vars.each { k, v -> binding.setVariable(k, v) }
def out = new GroovyShell(binding).evaluate(code)
println JsonOutput.toJson(out)
