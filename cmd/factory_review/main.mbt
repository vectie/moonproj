///|
fn main raise {
  let args = @env.args()
  match args {
    [_, "--plan", project] => {
      for item in @factory.studies() {
        if item.id == project {
          println(ToJson::to_json(item.template).stringify(indent=2))
          return
        }
      }
      fail("Unknown factory research project")
    }
    [_, path] | [_, "--run", path] => {
      let review = @factory.review(@fs.read_file_to_string(path))
      let packet = review.feedback("autonomous-factory", "review", review.next)
      println(packet.stringify(indent=2))
    }
    _ =>
      fail(
        "Expected RUN.json or --plan industrial-intelligence|autonomous-factory|vectie-t1",
      )
  }
}
