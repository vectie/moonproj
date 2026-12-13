///|
// Local board data conversion only; the existing template reader remains authoritative.
fn plan_trello_convert_json(source : String) -> String {
  plan_import_adapter(source, "Trello", trello_plan)
}

///|
fn plan_trello_read_template(
  source : String,
) -> @plan_workbench.Template raise @plan_workbench.InputError {
  let result = @json.parse(plan_trello_convert_json(source)) catch {
    _ => raise @plan_workbench.Invalid("Trello import returned invalid JSON")
  }
  guard result is { "error": String(error), "template": String(template), .. } else {
    raise @plan_workbench.Invalid("Trello import returned an invalid result")
  }
  if !error.is_empty() {
    raise @plan_workbench.Invalid(error)
  }
  @plan_workbench.read_template(template)
}
