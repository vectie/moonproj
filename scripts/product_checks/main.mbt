///|
async fn main {
  match @env.args()[1:] {
    ["gateway", .. rest] =>
      gateway(
        options(
          rest,
          ["--binary", "--catalog", "--documents", "--launcher", "--output"],
          flags=["--baseline"],
        ),
      )
    ["test", .. rest] =>
      test_catalog(
        options(rest, ["--repository"]).get("--repository").unwrap_or("."),
      )
    ["generate", .. rest] =>
      generate(options(rest, ["--evidence", "--requirements", "--output"]))
    ["verify", .. rest] => {
      let opts = options(rest, ["--repository", "--source-workspace"])
      println(
        catalog(
          opts.get("--repository").unwrap_or("."),
          opts.get("--source-workspace"),
        ).stringify(indent=2),
      )
    }
    _ => fail("expected verify, test, generate or gateway")
  }
}
