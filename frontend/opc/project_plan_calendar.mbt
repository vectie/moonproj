///|
fn plan_calendar_download(text : String) -> Unit {
  @web.download(text, "text/calendar;charset=utf-8", "plan-milestones.ics")
}
