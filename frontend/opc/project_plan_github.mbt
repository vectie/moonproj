///|
// Local saved issue export conversion; no GitHub network access.
fn plan_github_convert_json(source : String) -> String {
  plan_import_adapter(source, "GitHub", github_plan)
}

///|
fn plan_github_read_template(
  source : String,
) -> @plan_workbench.Template raise @plan_workbench.InputError {
  let result = @json.parse(plan_github_convert_json(source)) catch {
    _ => raise @plan_workbench.Invalid("GitHub import returned invalid JSON")
  }
  guard result is { "error": String(error), "template": String(template), .. } else {
    raise @plan_workbench.Invalid("GitHub import returned an invalid result")
  }
  if !error.is_empty() {
    raise @plan_workbench.Invalid(error)
  }
  @plan_workbench.read_template(template)
}
