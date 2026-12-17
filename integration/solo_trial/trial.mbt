///|
/// Compare one proposed delivery and a two-hour overrun at CNY 100/h.
/// All figures are hypotheses. No company ledger or approval is written.
/// ```mbt check
/// test {
///   assert_true(@solo_trial.assess(1, 8, 0, 899) is { "stress_cny": -101, .. })
/// }
/// ```
pub fn assess(
  team : Int32,
  hours : Int32,
  cash : Int32,
  price : Int32,
) -> Json raise {
  guard team == 1 &&
    hours is (1..<=32) &&
    cash is (0..<=2000) &&
    price is (1..<=20000) else {
    fail("Outside solo trial envelope")
  }
  let ceiling = @finance.BudgetLine::new(
    line_id="trial",
    principal_id="simulation",
    scope="per-order cash",
    currency="CNY",
    allocated_minor=200000L,
  )
  let available = if cash == 0 {
    ceiling
  } else {
    ceiling.reserve(amount_minor=cash.to_int64() * 100L)
  }
  let cost = hours * 100 + cash
  let net = price - cost
  {
    "contract": "moonproj.solo-trial.v1",
    "team_size": team,
    "simulation": true,
    "authorized": false,
    "cash_left_cny": available.available_minor().to_int() / 100,
    "cost_cny": cost,
    "price_cny": price,
    "no_sale_cny": -cost,
    "one_sale_cny": net,
    "stress_cny": net - 200,
    "min_positive_stressed_price_cny": cost + 201,
    "decision": if net > 200 && hours + 2 <= 32 {
      "review_only"
    } else {
      "hold"
    },
  }
}
