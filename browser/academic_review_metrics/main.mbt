///|
using @host {
  type V,
  v,
  prop,
  global_value,
  undef,
  opt,
  call,
  invoke,
  make,
  lookup,
  truthy,
  number,
  same,
  combine,
  obj,
  sequence,
  entries,
  spread,
  fallback,
  then_value,
  default_value,
  scalar,
  absent,
}

///|
let k_zh_benchmark : Ref[V] = Ref(undef())

///|
let k_en_benchmark : Ref[V] = Ref(undef())

///|
let k_shared_patterns : Ref[V] = Ref(undef())

///|
let k_bridge_anchors : Ref[V] = Ref(undef())

///|
let k_new_concept_patterns : Ref[V] = Ref(undef())

///|
let k_theory_verbs : Ref[V] = Ref(undef())

///|
let k_method_verbs : Ref[V] = Ref(undef())

///|
fn count_matches(text : V, regex : V) -> V {
  let m : V = call(text, "match", [regex])
  return if truthy(m) { prop(m, "length") } else { v(0) }
}

///|
fn round2(n : V) -> V {
  return v(
    number(call(global_value("Math"), "round", [v(number(n) * 100.0)])) / 100.0,
  )
}

///|
fn calc_mattr(tokens : V, arg_1 : V) -> V {
  let window_size : V = default_value(arg_1, () => v(100))
  if truthy(v(!truthy(prop(tokens, "length")))) {
    return v(0)
  }
  if truthy(v(scalar(tokens, "length") <= number(window_size))) {
    return round2(
      v(
        number(prop(make(global_value("Set"), [tokens]), "size")) /
        scalar(tokens, "length"),
      ),
    )
  }
  let mut sum : V = v(0)
  let mut windows : V = v(0)
  let step : V = call(global_value("Math"), "max", [
    v(1),
    call(global_value("Math"), "floor", [v(number(window_size) / 4.0)]),
  ])
  for i = v(0)
      truthy(v(number(i) <= scalar(tokens, "length") - number(window_size)))
      i = combine(i, step) {
    ({
      sum = combine(
        sum,
        v(
          number(
            prop(
              make(global_value("Set"), [
                call(tokens, "slice", [i, combine(i, window_size)]),
              ]),
              "size",
            ),
          ) /
          number(window_size),
        ),
      )
      sum
    })
    |> ignore
    ({
      windows = combine(windows, v(1))
      windows
    })
    |> ignore
  }
  return round2(
    v(number(sum) / number(call(global_value("Math"), "max", [v(1), windows]))),
  )
}

///|
fn calc_sd(values : V, mean : V) -> V {
  if truthy(v(!truthy(prop(values, "length")))) {
    return v(0)
  }
  let variance : V = v(
    number(
      call(values, "reduce", [
        v(fn(a : V, v_value : V) -> V {
          return combine(
            a,
            call(global_value("Math"), "pow", [
              v(number(v_value) - number(mean)),
              v(2),
            ]),
          )
        }),
        v(0),
      ]),
    ) /
    scalar(values, "length"),
  )
  return call(global_value("Math"), "sqrt", [variance])
}

///|
fn evaluate_academic_text(text : V) -> V {
  let clean : V = invoke(global_value("String"), [fallback(text, () => v(""))])
  let ref_heading_idx : V = call(clean, "lastIndexOf", [v("\n参考文献")])
  let body_only : V = if truthy(
      v(number(ref_heading_idx) > scalar(clean, "length") * 0.5),
    ) {
    call(clean, "slice", [v(0), ref_heading_idx])
  } else {
    clean
  }
  let cn_chars : V = count_matches(
    body_only,
    make(global_value("RegExp"), [v("[\\u4e00-\\u9fff]"), v("g")]),
  )
  let scale : V = v(
    10000.0 / number(call(global_value("Math"), "max", [v(1), cn_chars])),
  )
  let shared_count : V = call(k_shared_patterns.val, "reduce", [
    v(fn(acc : V, r : V) -> V {
      return combine(acc, count_matches(body_only, r))
    }),
    v(0),
  ])
  let new_count : V = call(k_new_concept_patterns.val, "reduce", [
    v(fn(acc : V, r : V) -> V {
      return combine(acc, count_matches(body_only, r))
    }),
    v(0),
  ])
  let total_concept : V = call(global_value("Math"), "max", [
    v(1),
    combine(shared_count, new_count),
  ])
  let shared_ratio : V = v(number(shared_count) / number(total_concept))
  let novelty_ratio : V = v(number(new_count) / number(total_concept))
  let mut shared_score : V = v(100)
  if truthy(
      v(
        number(shared_ratio) <
        number(prop(k_zh_benchmark.val, "sharedRatioMin")),
      ),
    ) {
    ({
      shared_score = call(global_value("Math"), "max", [
        v(40),
        call(global_value("Math"), "round", [
          v(
            100.0 -
            (
              number(prop(k_zh_benchmark.val, "sharedRatioMin")) -
              number(shared_ratio)
            ) *
            400.0,
          ),
        ]),
      ])
      shared_score
    })
    |> ignore
  } else if truthy(
      v(
        number(shared_ratio) >
        number(prop(k_zh_benchmark.val, "sharedRatioMax")),
      ),
    ) {
    ({
      shared_score = call(global_value("Math"), "max", [
        v(50),
        call(global_value("Math"), "round", [
          v(
            100.0 -
            (
              number(shared_ratio) -
              number(prop(k_zh_benchmark.val, "sharedRatioMax"))
            ) *
            300.0,
          ),
        ]),
      ])
      shared_score
    })
    |> ignore
  }
  let min_bridge : V = if truthy(v(number(cn_chars) > 3000.0)) {
    v(2)
  } else {
    v(1)
  }
  let bridges : V = call(k_bridge_anchors.val, "map", [
    v(fn(arg_0 : V) -> V {
      let group_4625 : V = arg_0
      let label : V = opt(group_4625, "0")
      let rx : V = opt(group_4625, "1")
      let count : V = count_matches(body_only, rx)
      return obj([
        ("label", label),
        ("count", count),
        ("per10k", round2(v(number(count) * number(scale)))),
        ("present", v(number(count) >= number(min_bridge))),
      ])
    }),
  ])
  let bridges_present : V = prop(
    call(bridges, "filter", [v(fn(b : V) -> V { return prop(b, "present") })]),
    "length",
  )
  let bridge_score : V = call(global_value("Math"), "round", [
    v(number(bridges_present) / scalar(bridges, "length") * 100.0),
  ])
  let theory_breakdown : V = call(k_theory_verbs.val, "map", [
    v(fn(arg_0 : V) -> V {
      let group_5006 : V = arg_0
      let label : V = opt(group_5006, "0")
      let rx : V = opt(group_5006, "1")
      let count : V = count_matches(body_only, rx)
      return obj([
        ("label", label),
        ("count", count),
        ("per10k", round2(v(number(count) * number(scale)))),
      ])
    }),
  ])
  let theory_total : V = call(theory_breakdown, "reduce", [
    v(fn(a : V, b : V) -> V { return combine(a, prop(b, "count")) }),
    v(0),
  ])
  let method_total : V = call(k_method_verbs.val, "reduce", [
    v(fn(a : V, r : V) -> V { return combine(a, count_matches(body_only, r)) }),
    v(0),
  ])
  let theory_per10k : V = round2(v(number(theory_total) * number(scale)))
  let verb_score : V = call(global_value("Math"), "min", [
    v(100),
    call(global_value("Math"), "round", [
      v(
        number(theory_per10k) /
        number(prop(k_zh_benchmark.val, "theoryVerbPer10k")) *
        100.0,
      ),
    ]),
  ])
  let ke_all : V = fallback(
    call(body_only, "match", [
      make(global_value("RegExp"), [v("可[\\u4e00-\\u9fff]{1,3}"), v("g")]),
    ]),
    () => sequence([]),
  )
  let ke_adj_count : V = prop(
    call(ke_all, "filter", [
      v(fn(w : V) -> V {
        return v(
          !truthy(
            call(
              make(global_value("RegExp"), [
                v("^(可以|可能|可是|可见|可知)"),
                v(""),
              ]),
              "test",
              [w],
            ),
          ),
        )
      }),
    ]),
    "length",
  )
  let defensive : V = obj([
    (
      "ba",
      round2(
        v(
          number(
            count_matches(
              body_only,
              make(global_value("RegExp"), [v("把(?!握)"), v("g")]),
            ),
          ) *
          number(scale),
        ),
      ),
    ),
    (
      "ruoZe",
      round2(
        v(
          number(
            count_matches(
              body_only,
              make(global_value("RegExp"), [
                v("若[^。；\\n]{1,30}(则|就)"),
                v("g"),
              ]),
            ),
          ) *
          number(scale),
        ),
      ),
    ),
    (
      "budeng",
      round2(
        v(
          number(
            count_matches(
              body_only,
              make(global_value("RegExp"), [
                v(
                  "(不等于|不代表|不意味着|不构成|不作为|不预设|不以)",
                ),
                v("g"),
              ]),
            ),
          ) *
          number(scale),
        ),
      ),
    ),
    (
      "buneng",
      round2(
        v(
          number(
            count_matches(
              body_only,
              make(global_value("RegExp"), [v("(不能|不会|不再)"), v("g")]),
            ),
          ) *
          number(scale),
        ),
      ),
    ),
    (
      "bushi",
      round2(
        v(
          number(
            count_matches(
              body_only,
              make(global_value("RegExp"), [v("(不是|并非)"), v("g")]),
            ),
          ) *
          number(scale),
        ),
      ),
    ),
    (
      "erfei",
      round2(
        v(
          number(
            count_matches(
              body_only,
              make(global_value("RegExp"), [v("(而不是|而非)"), v("g")]),
            ),
          ) *
          number(scale),
        ),
      ),
    ),
    ("keAdj", round2(v(number(ke_adj_count) * number(scale)))),
    (
      "keneng",
      round2(
        v(
          number(
            count_matches(
              body_only,
              make(global_value("RegExp"), [v("(可能|尝试|试图)"), v("g")]),
            ),
          ) *
          number(scale),
        ),
      ),
    ),
  ])
  let mut def_penalty : V = v(0)
  if truthy(
      v(
        number(prop(defensive, "ba")) >
        number(prop(k_zh_benchmark.val, "baPer10k")),
      ),
    ) {
    ({
      def_penalty = combine(def_penalty, v(12))
      def_penalty
    })
    |> ignore
  }
  if truthy(
      v(
        number(prop(defensive, "ruoZe")) >
        number(prop(k_zh_benchmark.val, "ruoZePer10k")),
      ),
    ) {
    ({
      def_penalty = combine(def_penalty, v(12))
      def_penalty
    })
    |> ignore
  }
  if truthy(v(number(prop(defensive, "budeng")) > 0.5)) {
    ({
      def_penalty = combine(def_penalty, v(14))
      def_penalty
    })
    |> ignore
  }
  if truthy(
      v(
        number(prop(defensive, "buneng")) >
        number(prop(k_zh_benchmark.val, "bunengPer10k")),
      ),
    ) {
    ({
      def_penalty = combine(def_penalty, v(12))
      def_penalty
    })
    |> ignore
  }
  if truthy(
      v(
        number(prop(defensive, "bushi")) >
        number(prop(k_zh_benchmark.val, "bushiPer10k")),
      ),
    ) {
    ({
      def_penalty = combine(def_penalty, v(10))
      def_penalty
    })
    |> ignore
  }
  if truthy(
      v(
        number(prop(defensive, "erfei")) >
        number(prop(k_zh_benchmark.val, "erfeiPer10k")),
      ),
    ) {
    ({
      def_penalty = combine(def_penalty, v(10))
      def_penalty
    })
    |> ignore
  }
  if truthy(
      v(
        number(prop(defensive, "keAdj")) >
        number(prop(k_zh_benchmark.val, "keAdjPer10k")),
      ),
    ) {
    ({
      def_penalty = combine(def_penalty, v(16))
      def_penalty
    })
    |> ignore
  }
  if truthy(
      v(
        number(prop(defensive, "keneng")) >
        number(prop(k_zh_benchmark.val, "kenengPer10k")),
      ),
    ) {
    ({
      def_penalty = combine(def_penalty, v(14))
      def_penalty
    })
    |> ignore
  }
  let defensive_score : V = call(global_value("Math"), "max", [
    v(0),
    v(100.0 - number(def_penalty)),
  ])
  let sents : V = call(
    call(
      call(body_only, "split", [
        make(global_value("RegExp"), [v("[。！？]"), v("")]),
      ]),
      "map",
      [
        v(fn(s : V) -> V {
          return call(
            call(s, "replace", [
              make(global_value("RegExp"), [v("\\s+"), v("g")]),
              v(""),
            ]),
            "trim",
            [],
          )
        }),
      ],
    ),
    "filter",
    [
      v(fn(s : V) -> V {
        return then_value(v(scalar(s, "length") >= 6.0), () => {
          v(
            !truthy(
              call(
                make(global_value("RegExp"), [
                  v("^[\\d.\\-表图第#\\[\\]]"),
                  v(""),
                ]),
                "test",
                [s],
              ),
            ),
          )
        })
      }),
    ],
  )
  let sent_lens : V = call(sents, "map", [
    v(fn(s : V) -> V { return prop(s, "length") }),
  ])
  let avg_sent_len : V = if truthy(prop(sent_lens, "length")) {
    round2(
      v(
        number(
          call(sent_lens, "reduce", [
            v(fn(a : V, b : V) -> V { return combine(a, b) }),
            v(0),
          ]),
        ) /
        scalar(sent_lens, "length"),
      ),
    )
  } else {
    v(0)
  }
  let sent_sd : V = round2(calc_sd(sent_lens, avg_sent_len))
  let burstiness_cv : V = if truthy(avg_sent_len) {
    round2(v(number(sent_sd) / number(avg_sent_len)))
  } else {
    v(0)
  }
  let choppy_count : V = prop(
    call(sents, "filter", [
      v(fn(s : V) -> V { return v(scalar(s, "length") < 16.0) }),
    ]),
    "length",
  )
  let run_on_count : V = prop(
    call(sents, "filter", [
      v(fn(s : V) -> V { return v(scalar(s, "length") > 90.0) }),
    ]),
    "length",
  )
  let choppy_ratio : V = if truthy(prop(sents, "length")) {
    round2(v(number(choppy_count) / scalar(sents, "length")))
  } else {
    v(0)
  }
  let run_on_ratio : V = if truthy(prop(sents, "length")) {
    round2(v(number(run_on_count) / scalar(sents, "length")))
  } else {
    v(0)
  }
  let mut rhythm_penalty : V = v(0)
  if truthy(
      fallback(
        v(number(avg_sent_len) < number(prop(k_zh_benchmark.val, "avgSentMin"))),
        () => {
          v(
            number(avg_sent_len) >
            number(prop(k_zh_benchmark.val, "avgSentMax")),
          )
        },
      ),
    ) {
    ({
      rhythm_penalty = combine(rhythm_penalty, v(15))
      rhythm_penalty
    })
    |> ignore
  }
  if truthy(
      v(
        number(choppy_ratio) >
        number(prop(k_zh_benchmark.val, "choppyRatioMax")),
      ),
    ) {
    ({
      rhythm_penalty = combine(rhythm_penalty, v(15))
      rhythm_penalty
    })
    |> ignore
  }
  if truthy(
      v(
        number(run_on_ratio) > number(prop(k_zh_benchmark.val, "runOnRatioMax")),
      ),
    ) {
    ({
      rhythm_penalty = combine(rhythm_penalty, v(20))
      rhythm_penalty
    })
    |> ignore
  }
  if truthy(
      then_value(v(number(burstiness_cv) < 0.3), () => {
        v(scalar(sents, "length") > 10.0)
      }),
    ) {
    ({
      rhythm_penalty = combine(rhythm_penalty, v(15))
      rhythm_penalty
    })
    |> ignore
  }
  let rhythm_score : V = call(global_value("Math"), "max", [
    v(0),
    v(100.0 - number(rhythm_penalty)),
  ])
  let triad_count : V = count_matches(
    body_only,
    make(global_value("RegExp"), [
      v(
        "[\\u4e00-\\u9fff]{2,6}、[\\u4e00-\\u9fff]{2,6}[和与][\\u4e00-\\u9fff]{2,6}",
      ),
      v("g"),
    ]),
  )
  let semicolon_count : V = count_matches(
    body_only,
    make(global_value("RegExp"), [v("；"), v("g")]),
  )
  let shell_verb_count : V = count_matches(
    body_only,
    make(global_value("RegExp"), [
      v("(进行|开展|实现|提供)[\\u4e00-\\u9fff]{2,6}"),
      v("g"),
    ]),
  )
  let triad_per10k : V = round2(v(number(triad_count) * number(scale)))
  let semicolon_per10k : V = round2(v(number(semicolon_count) * number(scale)))
  let shell_verb_per10k : V = round2(
    v(number(shell_verb_count) * number(scale)),
  )
  let paras : V = call(
    call(
      call(body_only, "split", [
        make(global_value("RegExp"), [v("\\n+"), v("")]),
      ]),
      "map",
      [v(fn(p : V) -> V { return call(p, "trim", []) })],
    ),
    "filter",
    [v(fn(p : V) -> V { return v(scalar(p, "length") > 40.0) })],
  )
  let opener_counts : V = make(global_value("Map"), [])
  for p in entries(paras) {
    let key : V = call(p, "slice", [v(0), v(4)])
    call(opener_counts, "set", [
      key,
      combine(fallback(call(opener_counts, "get", [key]), () => v(0)), v(1)),
    ])
    |> ignore
  }
  let max_opener_repeat : V = if truthy(prop(opener_counts, "size")) {
    call(
      global_value("Math"),
      "max",
      spread([
        v(
          call(global_value("Array"), "from", [
            call(opener_counts, "values", []),
          ]),
        ),
      ]).cast(),
    )
  } else {
    v(0)
  }
  let mut anti_ai_penalty : V = v(0)
  if truthy(
      v(
        number(triad_per10k) >
        number(prop(k_zh_benchmark.val, "triadPer10kMax")),
      ),
    ) {
    ({
      anti_ai_penalty = combine(
        anti_ai_penalty,
        call(global_value("Math"), "min", [
          v(35),
          call(global_value("Math"), "round", [
            v(
              (
                number(triad_per10k) -
                number(prop(k_zh_benchmark.val, "triadPer10kMax"))
              ) *
              0.6,
            ),
          ]),
        ]),
      )
      anti_ai_penalty
    })
    |> ignore
  }
  if truthy(
      v(
        number(semicolon_per10k) >
        number(prop(k_zh_benchmark.val, "semicolonPer10kMax")),
      ),
    ) {
    ({
      anti_ai_penalty = combine(
        anti_ai_penalty,
        call(global_value("Math"), "min", [
          v(30),
          call(global_value("Math"), "round", [
            v(
              (
                number(semicolon_per10k) -
                number(prop(k_zh_benchmark.val, "semicolonPer10kMax"))
              ) *
              1.1,
            ),
          ]),
        ]),
      )
      anti_ai_penalty
    })
    |> ignore
  }
  if truthy(
      v(
        number(shell_verb_per10k) >
        number(prop(k_zh_benchmark.val, "shellVerbPer10kMax")),
      ),
    ) {
    ({
      anti_ai_penalty = combine(
        anti_ai_penalty,
        call(global_value("Math"), "min", [
          v(20),
          call(global_value("Math"), "round", [
            v(
              (
                number(shell_verb_per10k) -
                number(prop(k_zh_benchmark.val, "shellVerbPer10kMax"))
              ) *
              1.8,
            ),
          ]),
        ]),
      )
      anti_ai_penalty
    })
    |> ignore
  }
  if truthy(
      v(
        number(max_opener_repeat) >
        number(prop(k_zh_benchmark.val, "maxOpenerRepeat")),
      ),
    ) {
    ({
      anti_ai_penalty = combine(anti_ai_penalty, v(15))
      anti_ai_penalty
    })
    |> ignore
  }
  let anti_ai_score : V = call(global_value("Math"), "max", [
    v(0),
    v(100.0 - number(anti_ai_penalty)),
  ])
  let cn_only : V = fallback(
    call(body_only, "match", [
      make(global_value("RegExp"), [v("[\\u4e00-\\u9fff]"), v("g")]),
    ]),
    () => sequence([]),
  )
  let bigrams : V = sequence([])
  for i = v(0)
      truthy(v(number(i) < scalar(cn_only, "length") - 1.0))
      i = combine(i, v(1)) {
    call(bigrams, "push", [
      combine(lookup(cn_only, i), lookup(cn_only, combine(i, v(1)))),
    ])
    |> ignore
  }
  let mattr : V = calc_mattr(bigrams, v(200))
  let lexical_score : V = call(global_value("Math"), "min", [
    v(100),
    call(global_value("Math"), "round", [v(number(mattr) * 115.0)]),
  ])
  let concrete_count : V = count_matches(
    body_only,
    make(global_value("RegExp"), [
      v(
        "(\\d+(?:\\.\\d+)?%|\\d{4}年|\\d+[—–-]\\d+|\\d+家|\\d+份|\\d+周|\\d+小时)",
      ),
      v("g"),
    ]),
  )
  let filler_count : V = count_matches(
    body_only,
    make(global_value("RegExp"), [
      v(
        "(在一定程度上|总体来看|值得注意的是|显而易见|毫无疑问)",
      ),
      v("g"),
    ]),
  )
  let concrete_per10k : V = round2(v(number(concrete_count) * number(scale)))
  let filler_per10k : V = round2(v(number(filler_count) * number(scale)))
  let grounding_score : V = call(global_value("Math"), "max", [
    v(40),
    call(global_value("Math"), "min", [
      v(100),
      call(global_value("Math"), "round", [
        v(
          number(
            combine(
              v(65),
              call(global_value("Math"), "min", [
                v(35),
                v(number(concrete_per10k) * 1.4),
              ]),
            ),
          ) -
          number(filler_per10k) * 5.0,
        ),
      ]),
    ]),
  ])
  let citation_count : V = combine(
    count_matches(
      body_only,
      make(global_value("RegExp"), [v("\\[\\d+(?:[-–,]\\d+)*\\]"), v("g")]),
    ),
    count_matches(
      body_only,
      make(global_value("RegExp"), [
        v("[（(][A-Za-z\\u4e00-\\u9fff]+[^）)]{0,24}(?:19|20)\\d\\d[）)]"),
        v("g"),
      ]),
    ),
  )
  let citation_per10k : V = round2(v(number(citation_count) * number(scale)))
  let rigor_score : V = call(global_value("Math"), "min", [
    v(100),
    call(global_value("Math"), "round", [
      combine(
        v(50),
        call(global_value("Math"), "min", [
          v(50),
          v(number(citation_per10k) * 1.4),
        ]),
      ),
    ]),
  ])
  let para_lens : V = call(paras, "map", [
    v(fn(p : V) -> V { return prop(p, "length") }),
  ])
  let avg_para_len : V = if truthy(prop(para_lens, "length")) {
    round2(
      v(
        number(
          call(para_lens, "reduce", [
            v(fn(a : V, b : V) -> V { return combine(a, b) }),
            v(0),
          ]),
        ) /
        scalar(para_lens, "length"),
      ),
    )
  } else {
    v(0)
  }
  let wall_count : V = prop(
    call(para_lens, "filter", [
      v(fn(l : V) -> V { return v(number(l) > 450.0) }),
    ]),
    "length",
  )
  let wall_ratio : V = if truthy(prop(para_lens, "length")) {
    round2(v(number(wall_count) / scalar(para_lens, "length")))
  } else {
    v(0)
  }
  let paragraph_score : V = call(global_value("Math"), "max", [
    v(50),
    call(global_value("Math"), "round", [v(100.0 - number(wall_ratio) * 100.0)]),
  ])
  let passive_count : V = count_matches(
    body_only,
    make(global_value("RegExp"), [
      v(
        "(被用于|被视为|被界定|被赋予|得到检验|加以处理|加以检验|加以分析)",
      ),
      v("g"),
    ]),
  )
  let passive_per10k : V = round2(v(number(passive_count) * number(scale)))
  let voice_score : V = if truthy(
      v(
        number(passive_per10k) <=
        number(prop(k_zh_benchmark.val, "passivePer10kMax")),
      ),
    ) {
    v(100)
  } else {
    call(global_value("Math"), "max", [
      v(50),
      call(global_value("Math"), "round", [
        v(
          100.0 -
          (
            number(passive_per10k) -
            number(prop(k_zh_benchmark.val, "passivePer10kMax"))
          ) *
          3.0,
        ),
      ]),
    ])
  }
  let cohesion_families : V = sequence([
    count_matches(
      body_only,
      make(global_value("RegExp"), [v("(因此|因而|据此|由此)"), v("g")]),
    ),
    count_matches(
      body_only,
      make(global_value("RegExp"), [
        v("(然而|但是|但|相反|相比之下)"),
        v("g"),
      ]),
    ),
    count_matches(
      body_only,
      make(global_value("RegExp"), [
        v("(同时|此外|进一步|在此基础上)"),
        v("g"),
      ]),
    ),
    count_matches(
      body_only,
      make(global_value("RegExp"), [
        v("(首先|其次|最后|第一|第二|第三)"),
        v("g"),
      ]),
    ),
  ])
  let active_families : V = prop(
    call(cohesion_families, "filter", [
      v(fn(c : V) -> V { return v(number(c) > 0.0) }),
    ]),
    "length",
  )
  let cohesion_score : V = call(global_value("Math"), "round", [
    v(number(active_families) / 4.0 * 100.0),
  ])
  let epistemic_checks : V = sequence([
    v(
      number(
        count_matches(
          body_only,
          make(global_value("RegExp"), [v("证伪"), v("g")]),
        ),
      ) >
      0.0,
    ),
    v(
      number(
        count_matches(
          body_only,
          make(global_value("RegExp"), [v("边界条件|适用边界"), v("g")]),
        ),
      ) >
      0.0,
    ),
    v(
      number(
        count_matches(
          body_only,
          make(global_value("RegExp"), [v("稳健性"), v("g")]),
        ),
      ) >
      0.0,
    ),
    v(
      number(
        count_matches(
          body_only,
          make(global_value("RegExp"), [
            v("(替代解释|备选解释|内生性|反向因果)"),
            v("g"),
          ]),
        ),
      ) >
      0.0,
    ),
  ])
  let epistemic_score : V = call(global_value("Math"), "round", [
    v(
      scalar(
        call(epistemic_checks, "filter", [global_value("Boolean")]),
        "length",
      ) /
      4.0 *
      100.0,
    ),
  ])
  let sent_openers : V = call(sents, "map", [
    v(fn(s : V) -> V { return call(s, "slice", [v(0), v(2)]) }),
  ])
  let unique_opener_ratio : V = if truthy(prop(sent_openers, "length")) {
    round2(
      v(
        number(prop(make(global_value("Set"), [sent_openers]), "size")) /
        scalar(sent_openers, "length"),
      ),
    )
  } else {
    v(1)
  }
  let sentence_opener_score : V = call(global_value("Math"), "min", [
    v(100),
    call(global_value("Math"), "round", [v(number(unique_opener_ratio) * 150.0)]),
  ])
  let u1 : V = make(global_value("Map"), [])
  for ch in entries(cn_only) {
    call(u1, "set", [
      ch,
      combine(fallback(call(u1, "get", [ch]), () => v(0)), v(1)),
    ])
    |> ignore
  }
  let u2 : V = make(global_value("Map"), [])
  for bg in entries(bigrams) {
    call(u2, "set", [
      bg,
      combine(fallback(call(u2, "get", [bg]), () => v(0)), v(1)),
    ])
    |> ignore
  }
  let n1 : V = call(global_value("Math"), "max", [v(1), prop(cn_only, "length")])
  let n2 : V = call(global_value("Math"), "max", [v(1), prop(bigrams, "length")])
  let mut h1 : V = v(0)
  for v_value in entries(call(u1, "values", [])) {
    ({
      h1 = v(
        number(h1) -
        number(
          v(
            number(v_value) /
            number(n1) *
            number(
              call(global_value("Math"), "log2", [
                v(number(v_value) / number(n1)),
              ]),
            ),
          ),
        ),
      )
      h1
    })
    |> ignore
  }
  let mut h2 : V = v(0)
  let mut m2 : V = v(0)
  let mut hapax_count : V = v(0)
  for v_value in entries(call(u2, "values", [])) {
    ({
      h2 = v(
        number(h2) -
        number(
          v(
            number(v_value) /
            number(n2) *
            number(
              call(global_value("Math"), "log2", [
                v(number(v_value) / number(n2)),
              ]),
            ),
          ),
        ),
      )
      h2
    })
    |> ignore
    ({
      m2 = combine(m2, v(number(v_value) * number(v_value)))
      m2
    })
    |> ignore
    if truthy(v(same(v_value, v(1)))) {
      ({
        hapax_count = combine(hapax_count, v(1))
        hapax_count
      })
      |> ignore
    }
  }
  let cond_entropy : V = round2(v(number(h2) - number(h1)))
  let yules_k : V = round2(
    v(
      10000.0 *
      (number(m2) - number(n2)) /
      number(
        call(global_value("Math"), "max", [v(1), v(number(n2) * number(n2))]),
      ),
    ),
  )
  let hapax_ratio : V = round2(
    v(
      number(hapax_count) /
      number(call(global_value("Math"), "max", [v(1), prop(u2, "size")])),
    ),
  )
  let consec_uniform : V = if truthy(v(scalar(sent_lens, "length") > 1.0)) {
    round2(
      v(
        scalar(
          call(call(sent_lens, "slice", [v(1)]), "filter", [
            v(fn(len : V, i : V) -> V {
              return v(
                number(
                  call(global_value("Math"), "abs", [
                    v(number(len) - number(lookup(sent_lens, i))),
                  ]),
                ) <=
                8.0,
              )
            }),
          ]),
          "length",
        ) /
        (scalar(sent_lens, "length") - 1.0),
      ),
    )
  } else {
    v(0)
  }
  let comma_period_ratio : V = round2(
    v(
      number(
        count_matches(
          body_only,
          make(global_value("RegExp"), [v("，"), v("g")]),
        ),
      ) /
      number(
        call(global_value("Math"), "max", [
          v(1),
          count_matches(
            body_only,
            make(global_value("RegExp"), [v("。"), v("g")]),
          ),
        ]),
      ),
    ),
  )
  let mut stat_penalty : V = v(0)
  if truthy(v(number(consec_uniform) > 0.28)) {
    ({
      stat_penalty = combine(stat_penalty, v(20))
      stat_penalty
    })
    |> ignore
  }
  if truthy(
      then_value(v(number(burstiness_cv) < 0.45), () => {
        v(scalar(sents, "length") > 20.0)
      }),
    ) {
    ({
      stat_penalty = combine(stat_penalty, v(15))
      stat_penalty
    })
    |> ignore
  }
  if truthy(v(number(yules_k) > 45.0)) {
    ({
      stat_penalty = combine(stat_penalty, v(15))
      stat_penalty
    })
    |> ignore
  }
  if truthy(
      then_value(v(number(hapax_ratio) < 0.55), () => v(number(n2) > 500.0)),
    ) {
    ({
      stat_penalty = combine(stat_penalty, v(15))
      stat_penalty
    })
    |> ignore
  }
  let stat_ai_score : V = call(global_value("Math"), "max", [
    v(0),
    v(100.0 - number(stat_penalty)),
  ])
  let overall : V = call(global_value("Math"), "round", [
    combine(
      combine(
        combine(
          combine(
            combine(
              combine(
                combine(
                  combine(
                    combine(
                      combine(
                        combine(
                          combine(
                            combine(
                              v(number(shared_score) * 0.11),
                              v(number(bridge_score) * 0.08),
                            ),
                            v(number(verb_score) * 0.08),
                          ),
                          v(number(defensive_score) * 0.13),
                        ),
                        v(number(rhythm_score) * 0.08),
                      ),
                      v(number(anti_ai_score) * 0.13),
                    ),
                    v(number(lexical_score) * 0.05),
                  ),
                  v(number(grounding_score) * 0.05),
                ),
                v(number(rigor_score) * 0.06),
              ),
              v(number(paragraph_score) * 0.05),
            ),
            v(number(voice_score) * 0.05),
          ),
          v(number(cohesion_score) * 0.04),
        ),
        v(number(epistemic_score) * 0.05),
      ),
      v(number(sentence_opener_score) * 0.04),
    ),
  ])
  return obj([
    ("language", v("zh")),
    ("cnChars", cn_chars),
    ("overall", overall),
    (
      "dimensions",
      obj([
        (
          "sharedLanguage",
          obj([
            ("score", shared_score),
            ("sharedRatio", round2(v(number(shared_ratio) * 100.0))),
            ("noveltyRatio", round2(v(number(novelty_ratio) * 100.0))),
            ("sharedCount", shared_count),
            ("newCount", new_count),
          ]),
        ),
        (
          "bridgeCoverage",
          obj([
            ("score", bridge_score),
            ("present", bridges_present),
            ("total", prop(bridges, "length")),
            ("bridges", bridges),
          ]),
        ),
        (
          "discourseVerbs",
          obj([
            ("score", verb_score),
            ("theoryPer10k", theory_per10k),
            ("theoryTotal", theory_total),
            ("methodTotal", method_total),
            ("breakdown", theory_breakdown),
          ]),
        ),
        (
          "defensiveRestraint",
          obj([("score", defensive_score), ("per10k", defensive)]),
        ),
        (
          "sentenceRhythm",
          obj([
            ("score", rhythm_score),
            ("sentenceCount", prop(sents, "length")),
            ("avgSentLen", avg_sent_len),
            ("sentSd", sent_sd),
            ("burstinessCv", burstiness_cv),
            ("choppyCount", choppy_count),
            ("choppyRatio", choppy_ratio),
            ("runOnCount", run_on_count),
            ("runOnRatio", run_on_ratio),
          ]),
        ),
        (
          "antiAiStyle",
          obj([
            ("score", anti_ai_score),
            ("triadCount", triad_count),
            ("triadPer10k", triad_per10k),
            ("semicolonCount", semicolon_count),
            ("semicolonPer10k", semicolon_per10k),
            ("shellVerbCount", shell_verb_count),
            ("shellVerbPer10k", shell_verb_per10k),
            ("maxOpenerRepeat", max_opener_repeat),
          ]),
        ),
        ("lexicalDiversity", obj([("score", lexical_score), ("mattr", mattr)])),
        (
          "concreteGrounding",
          obj([
            ("score", grounding_score),
            ("concreteCount", concrete_count),
            ("concretePer10k", concrete_per10k),
            ("fillerCount", filler_count),
            ("fillerPer10k", filler_per10k),
          ]),
        ),
        (
          "rigorSignals",
          obj([
            ("score", rigor_score),
            ("citationCount", citation_count),
            ("citationPer10k", citation_per10k),
          ]),
        ),
        (
          "paragraphBalance",
          obj([
            ("score", paragraph_score),
            ("paragraphCount", prop(paras, "length")),
            ("avgParaLen", avg_para_len),
            ("wallCount", wall_count),
            ("wallRatio", wall_ratio),
          ]),
        ),
        (
          "voiceClarity",
          obj([
            ("score", voice_score),
            ("passiveCount", passive_count),
            ("passivePer10k", passive_per10k),
          ]),
        ),
        (
          "cohesionVariety",
          obj([
            ("score", cohesion_score),
            ("activeFamilies", active_families),
            ("families", cohesion_families),
          ]),
        ),
        (
          "epistemicRigor",
          obj([
            ("score", epistemic_score),
            (
              "checksPassed",
              prop(
                call(epistemic_checks, "filter", [global_value("Boolean")]),
                "length",
              ),
            ),
            ("totalChecks", v(4)),
          ]),
        ),
        (
          "sentenceOpenerDiversity",
          obj([
            ("score", sentence_opener_score),
            ("uniqueOpenerRatio", unique_opener_ratio),
          ]),
        ),
        (
          "statisticalAiSignals",
          obj([
            ("score", stat_ai_score),
            ("condEntropy", cond_entropy),
            ("yulesK", yules_k),
            ("hapaxRatio", hapax_ratio),
            ("consecUniform", consec_uniform),
            ("commaPeriodRatio", comma_period_ratio),
          ]),
        ),
      ]),
    ),
  ])
}

///|
fn evaluate_english_academic_text(text : V) -> V {
  let clean : V = invoke(global_value("String"), [fallback(text, () => v(""))])
  let ref_idx : V = call(clean, "lastIndexOf", [v("\nReferences")])
  let body_only : V = if truthy(
      v(number(ref_idx) > scalar(clean, "length") * 0.4),
    ) {
    call(clean, "slice", [v(0), ref_idx])
  } else {
    clean
  }
  let words : V = call(
    fallback(
      call(body_only, "match", [
        make(global_value("RegExp"), [v("[A-Za-z]+"), v("g")]),
      ]),
      () => sequence([]),
    ),
    "map",
    [v(fn(w : V) -> V { return call(w, "toLowerCase", []) })],
  )
  let word_count : V = prop(words, "length")
  let scale : V = v(
    10000.0 / number(call(global_value("Math"), "max", [v(1), word_count])),
  )
  let sents : V = call(
    call(
      call(body_only, "split", [
        make(global_value("RegExp"), [v("[.!?]+"), v("")]),
      ]),
      "map",
      [v(fn(s : V) -> V { return call(s, "trim", []) })],
    ),
    "filter",
    [
      v(fn(s : V) -> V {
        return v(
          scalar(
            fallback(
              call(s, "match", [
                make(global_value("RegExp"), [v("[A-Za-z]+"), v("g")]),
              ]),
              () => sequence([]),
            ),
            "length",
          ) >=
          5.0,
        )
      }),
    ],
  )
  let sent_lens : V = call(sents, "map", [
    v(fn(s : V) -> V {
      return prop(
        fallback(
          call(s, "match", [
            make(global_value("RegExp"), [v("[A-Za-z]+"), v("g")]),
          ]),
          () => sequence([]),
        ),
        "length",
      )
    }),
  ])
  let avg_sent_len : V = if truthy(prop(sent_lens, "length")) {
    round2(
      v(
        number(
          call(sent_lens, "reduce", [
            v(fn(a : V, b : V) -> V { return combine(a, b) }),
            v(0),
          ]),
        ) /
        scalar(sent_lens, "length"),
      ),
    )
  } else {
    v(0)
  }
  let sent_sd : V = round2(calc_sd(sent_lens, avg_sent_len))
  let burstiness_cv : V = if truthy(avg_sent_len) {
    round2(v(number(sent_sd) / number(avg_sent_len)))
  } else {
    v(0)
  }
  let mut rhythm_penalty : V = v(0)
  if truthy(
      fallback(
        v(number(avg_sent_len) < number(prop(k_en_benchmark.val, "avgSentMin"))),
        () => {
          v(
            number(avg_sent_len) >
            number(prop(k_en_benchmark.val, "avgSentMax")),
          )
        },
      ),
    ) {
    ({
      rhythm_penalty = combine(rhythm_penalty, v(15))
      rhythm_penalty
    })
    |> ignore
  }
  if truthy(
      then_value(
        v(
          number(burstiness_cv) <
          number(prop(k_en_benchmark.val, "burstinessMin")),
        ),
        () => v(scalar(sents, "length") > 10.0),
      ),
    ) {
    ({
      rhythm_penalty = combine(rhythm_penalty, v(20))
      rhythm_penalty
    })
    |> ignore
  }
  let rhythm_score : V = call(global_value("Math"), "max", [
    v(0),
    v(100.0 - number(rhythm_penalty)),
  ])
  let semicolon_count : V = count_matches(
    body_only,
    make(global_value("RegExp"), [v(";"), v("g")]),
  )
  let em_dash_count : V = count_matches(
    body_only,
    make(global_value("RegExp"), [v("—"), v("g")]),
  )
  let rather_than_count : V = count_matches(
    body_only,
    make(global_value("RegExp"), [v("\\brather than\\b"), v("gi")]),
  )
  let transition_count : V = count_matches(
    body_only,
    make(global_value("RegExp"), [
      v(
        "\\b(Furthermore|Moreover|Additionally|Notably|Importantly|Specifically|Ultimately|Fundamentally),",
      ),
      v("gi"),
    ]),
  )
  let shell_phrase_count : V = count_matches(
    body_only,
    make(global_value("RegExp"), [
      v(
        "\\b(serves as|plays a [a-z]+ role|in terms of|with respect to|provides a framework)\\b",
      ),
      v("gi"),
    ]),
  )
  let filler_adj_count : V = count_matches(
    body_only,
    make(global_value("RegExp"), [
      v(
        "\\b(comprehensive|robust|systematic|multifaceted|pivotal|crucial|paramount)\\b",
      ),
      v("gi"),
    ]),
  )
  let not_merely_count : V = count_matches(
    body_only,
    make(global_value("RegExp"), [v("\\bnot (merely|simply|just)\\b"), v("gi")]),
  )
  let semicolon_per10k : V = round2(v(number(semicolon_count) * number(scale)))
  let em_dash_per10k : V = round2(v(number(em_dash_count) * number(scale)))
  let rather_than_per10k : V = round2(
    v(number(rather_than_count) * number(scale)),
  )
  let transition_per10k : V = round2(
    v(number(transition_count) * number(scale)),
  )
  let shell_phrase_per10k : V = round2(
    v(number(shell_phrase_count) * number(scale)),
  )
  let filler_adj_per10k : V = round2(
    v(number(filler_adj_count) * number(scale)),
  )
  let paras : V = call(
    call(
      call(body_only, "split", [
        make(global_value("RegExp"), [v("\\n+"), v("")]),
      ]),
      "map",
      [v(fn(p : V) -> V { return call(p, "trim", []) })],
    ),
    "filter",
    [
      v(fn(p : V) -> V {
        return v(
          scalar(
            call(p, "split", [make(global_value("RegExp"), [v("\\s+"), v("")])]),
            "length",
          ) >
          15.0,
        )
      }),
    ],
  )
  let opener_counts : V = make(global_value("Map"), [])
  for p in entries(paras) {
    let key : V = call(
      call(
        call(p, "split", [make(global_value("RegExp"), [v("\\s+"), v("")])]),
        "slice",
        [v(0), v(2)],
      ),
      "join",
      [v(" ")],
    )
    call(opener_counts, "set", [
      key,
      combine(fallback(call(opener_counts, "get", [key]), () => v(0)), v(1)),
    ])
    |> ignore
  }
  let max_opener_repeat : V = if truthy(prop(opener_counts, "size")) {
    call(
      global_value("Math"),
      "max",
      spread([
        v(
          call(global_value("Array"), "from", [
            call(opener_counts, "values", []),
          ]),
        ),
      ]).cast(),
    )
  } else {
    v(0)
  }
  let mut anti_ai_penalty : V = v(0)
  if truthy(
      v(
        number(semicolon_per10k) >
        number(prop(k_en_benchmark.val, "semicolonPer10kMax")),
      ),
    ) {
    ({
      anti_ai_penalty = combine(
        anti_ai_penalty,
        call(global_value("Math"), "min", [
          v(30),
          call(global_value("Math"), "round", [
            v(
              (
                number(semicolon_per10k) -
                number(prop(k_en_benchmark.val, "semicolonPer10kMax"))
              ) *
              1.5,
            ),
          ]),
        ]),
      )
      anti_ai_penalty
    })
    |> ignore
  }
  if truthy(
      v(
        number(em_dash_per10k) >
        number(prop(k_en_benchmark.val, "emDashPer10kMax")),
      ),
    ) {
    ({
      anti_ai_penalty = combine(anti_ai_penalty, v(12))
      anti_ai_penalty
    })
    |> ignore
  }
  if truthy(
      v(
        number(rather_than_per10k) >
        number(prop(k_en_benchmark.val, "ratherThanPer10kMax")),
      ),
    ) {
    ({
      anti_ai_penalty = combine(anti_ai_penalty, v(12))
      anti_ai_penalty
    })
    |> ignore
  }
  if truthy(
      v(
        number(transition_per10k) >
        number(prop(k_en_benchmark.val, "transitionPer10kMax")),
      ),
    ) {
    ({
      anti_ai_penalty = combine(anti_ai_penalty, v(12))
      anti_ai_penalty
    })
    |> ignore
  }
  if truthy(
      v(
        number(shell_phrase_per10k) >
        number(prop(k_en_benchmark.val, "shellPhrasePer10kMax")),
      ),
    ) {
    ({
      anti_ai_penalty = combine(anti_ai_penalty, v(12))
      anti_ai_penalty
    })
    |> ignore
  }
  if truthy(
      v(
        number(filler_adj_per10k) >
        number(prop(k_en_benchmark.val, "fillerAdjPer10kMax")),
      ),
    ) {
    ({
      anti_ai_penalty = combine(anti_ai_penalty, v(10))
      anti_ai_penalty
    })
    |> ignore
  }
  if truthy(v(number(not_merely_count) > 0.0)) {
    ({
      anti_ai_penalty = combine(anti_ai_penalty, v(10))
      anti_ai_penalty
    })
    |> ignore
  }
  if truthy(
      v(
        number(max_opener_repeat) >
        number(prop(k_en_benchmark.val, "maxOpenerRepeat")),
      ),
    ) {
    ({
      anti_ai_penalty = combine(
        anti_ai_penalty,
        call(global_value("Math"), "min", [
          v(20),
          v(
            (
              number(max_opener_repeat) -
              number(prop(k_en_benchmark.val, "maxOpenerRepeat"))
            ) *
            4.0,
          ),
        ]),
      )
      anti_ai_penalty
    })
    |> ignore
  }
  let anti_ai_score : V = call(global_value("Math"), "max", [
    v(0),
    v(100.0 - number(anti_ai_penalty)),
  ])
  let mattr : V = calc_mattr(words, v(100))
  let lexical_score : V = call(global_value("Math"), "min", [
    v(100),
    call(global_value("Math"), "round", [v(number(mattr) * 135.0)]),
  ])
  let citation_count : V = count_matches(
    body_only,
    make(global_value("RegExp"), [
      v("\\([A-Z][A-Za-z\\s&.,-]+(?:19|20)\\d\\d[a-z]?\\)"),
      v("g"),
    ]),
  )
  let citation_per10k : V = round2(v(number(citation_count) * number(scale)))
  let rigor_score : V = call(global_value("Math"), "min", [
    v(100),
    call(global_value("Math"), "round", [
      combine(
        v(50),
        call(global_value("Math"), "min", [
          v(50),
          v(number(citation_per10k) * 1.2),
        ]),
      ),
    ]),
  ])
  let passive_sents : V = prop(
    call(sents, "filter", [
      v(fn(s : V) -> V {
        return call(
          make(global_value("RegExp"), [
            v("\\b(is|are|was|were|be|been)\\s+[a-z]+ed\\b"),
            v("i"),
          ]),
          "test",
          [s],
        )
      }),
    ]),
    "length",
  )
  let passive_ratio : V = if truthy(prop(sents, "length")) {
    round2(v(number(passive_sents) / scalar(sents, "length")))
  } else {
    v(0)
  }
  let voice_score : V = if truthy(
      v(
        number(passive_ratio) <=
        number(prop(k_en_benchmark.val, "passiveRatioMax")),
      ),
    ) {
    v(100)
  } else {
    call(global_value("Math"), "max", [
      v(50),
      call(global_value("Math"), "round", [
        v(
          100.0 -
          (
            number(passive_ratio) -
            number(prop(k_en_benchmark.val, "passiveRatioMax"))
          ) *
          150.0,
        ),
      ]),
    ])
  }
  let en_families : V = sequence([
    count_matches(
      body_only,
      make(global_value("RegExp"), [
        v("\\b(therefore|thus|consequently|hence)\\b"),
        v("gi"),
      ]),
    ),
    count_matches(
      body_only,
      make(global_value("RegExp"), [
        v("\\b(however|yet|whereas|nevertheless|conversely)\\b"),
        v("gi"),
      ]),
    ),
    count_matches(
      body_only,
      make(global_value("RegExp"), [
        v("\\b(in addition|moreover|further|likewise)\\b"),
        v("gi"),
      ]),
    ),
    count_matches(
      body_only,
      make(global_value("RegExp"), [
        v("\\b(first|second|third|finally)\\b"),
        v("gi"),
      ]),
    ),
  ])
  let cohesion_score : V = call(global_value("Math"), "round", [
    v(
      scalar(
        call(en_families, "filter", [
          v(fn(c : V) -> V { return v(number(c) > 0.0) }),
        ]),
        "length",
      ) /
      4.0 *
      100.0,
    ),
  ])
  let epistemic_checks : V = sequence([
    v(
      number(
        count_matches(
          body_only,
          make(global_value("RegExp"), [v("\\bfalsif"), v("gi")]),
        ),
      ) >
      0.0,
    ),
    v(
      number(
        count_matches(
          body_only,
          make(global_value("RegExp"), [v("\\bboundary condition"), v("gi")]),
        ),
      ) >
      0.0,
    ),
    v(
      number(
        count_matches(
          body_only,
          make(global_value("RegExp"), [v("\\brobustness"), v("gi")]),
        ),
      ) >
      0.0,
    ),
    v(
      number(
        count_matches(
          body_only,
          make(global_value("RegExp"), [
            v("\\b(alternative explanation|endogeneity|reverse causality)\\b"),
            v("gi"),
          ]),
        ),
      ) >
      0.0,
    ),
  ])
  let epistemic_score : V = call(global_value("Math"), "round", [
    v(
      scalar(
        call(epistemic_checks, "filter", [global_value("Boolean")]),
        "length",
      ) /
      4.0 *
      100.0,
    ),
  ])
  let sent_openers : V = call(sents, "map", [
    v(fn(s : V) -> V {
      return call(
        call(
          call(
            call(s, "split", [make(global_value("RegExp"), [v("\\s+"), v("")])]),
            "slice",
            [v(0), v(2)],
          ),
          "join",
          [v(" ")],
        ),
        "toLowerCase",
        [],
      )
    }),
  ])
  let unique_opener_ratio : V = if truthy(prop(sent_openers, "length")) {
    round2(
      v(
        number(prop(make(global_value("Set"), [sent_openers]), "size")) /
        scalar(sent_openers, "length"),
      ),
    )
  } else {
    v(1)
  }
  let sentence_opener_score : V = call(global_value("Math"), "min", [
    v(100),
    call(global_value("Math"), "round", [v(number(unique_opener_ratio) * 145.0)]),
  ])
  let overall : V = call(global_value("Math"), "round", [
    combine(
      combine(
        combine(
          combine(
            combine(
              combine(
                combine(
                  v(number(anti_ai_score) * 0.3),
                  v(number(rhythm_score) * 0.16),
                ),
                v(number(lexical_score) * 0.1),
              ),
              v(number(rigor_score) * 0.12),
            ),
            v(number(voice_score) * 0.1),
          ),
          v(number(cohesion_score) * 0.06),
        ),
        v(number(epistemic_score) * 0.1),
      ),
      v(number(sentence_opener_score) * 0.06),
    ),
  ])
  return obj([
    ("language", v("en")),
    ("wordCount", word_count),
    ("overall", overall),
    (
      "dimensions",
      obj([
        (
          "antiAiStyle",
          obj([
            ("score", anti_ai_score),
            ("semicolonCount", semicolon_count),
            ("semicolonPer10k", semicolon_per10k),
            ("emDashCount", em_dash_count),
            ("emDashPer10k", em_dash_per10k),
            ("ratherThanCount", rather_than_count),
            ("ratherThanPer10k", rather_than_per10k),
            ("transitionCount", transition_count),
            ("shellPhraseCount", shell_phrase_count),
            ("fillerAdjCount", filler_adj_count),
            ("notMerelyCount", not_merely_count),
            ("maxOpenerRepeat", max_opener_repeat),
          ]),
        ),
        (
          "sentenceRhythm",
          obj([
            ("score", rhythm_score),
            ("sentenceCount", prop(sents, "length")),
            ("avgSentLen", avg_sent_len),
            ("sentSd", sent_sd),
            ("burstinessCv", burstiness_cv),
          ]),
        ),
        ("lexicalDiversity", obj([("score", lexical_score), ("mattr", mattr)])),
        (
          "rigorSignals",
          obj([
            ("score", rigor_score),
            ("citationCount", citation_count),
            ("citationPer10k", citation_per10k),
          ]),
        ),
        (
          "voiceClarity",
          obj([
            ("score", voice_score),
            ("passiveSents", passive_sents),
            ("passiveRatio", passive_ratio),
          ]),
        ),
        (
          "cohesionVariety",
          obj([
            ("score", cohesion_score),
            (
              "activeFamilies",
              prop(
                call(en_families, "filter", [
                  v(fn(c : V) -> V { return v(number(c) > 0.0) }),
                ]),
                "length",
              ),
            ),
            ("families", en_families),
          ]),
        ),
        (
          "epistemicRigor",
          obj([
            ("score", epistemic_score),
            (
              "checksPassed",
              prop(
                call(epistemic_checks, "filter", [global_value("Boolean")]),
                "length",
              ),
            ),
            ("totalChecks", v(4)),
          ]),
        ),
        (
          "sentenceOpenerDiversity",
          obj([
            ("score", sentence_opener_score),
            ("uniqueOpenerRatio", unique_opener_ratio),
          ]),
        ),
      ]),
    ),
  ])
}

///|
fn evaluate_sliding_window_detectors(text : V, arg_1 : V) -> V {
  let lang : V = default_value(arg_1, () => v("auto"))
  let clean : V = invoke(global_value("String"), [fallback(text, () => v(""))])
  let detected_lang : V = if truthy(v(same(lang, v("auto")))) {
    if truthy(
        v(
          number(
            count_matches(
              clean,
              make(global_value("RegExp"), [v("[\\u4e00-\\u9fff]"), v("g")]),
            ),
          ) >
          number(
            count_matches(
              clean,
              make(global_value("RegExp"), [v("[A-Za-z]+"), v("g")]),
            ),
          ),
        ),
      ) {
      v("zh")
    } else {
      v("en")
    }
  } else {
    lang
  }
  let ref_marker : V = if truthy(v(same(detected_lang, v("zh")))) {
    v("\n参考文献")
  } else {
    v("\nReferences")
  }
  let ref_idx : V = call(clean, "lastIndexOf", [ref_marker])
  let body_only : V = if truthy(
      v(number(ref_idx) > scalar(clean, "length") * 0.4),
    ) {
    call(clean, "slice", [v(0), ref_idx])
  } else {
    clean
  }
  let raw_sents : V = if truthy(v(same(detected_lang, v("zh")))) {
    call(
      call(
        call(body_only, "split", [
          make(global_value("RegExp"), [v("[。！？]"), v("")]),
        ]),
        "map",
        [
          v(fn(s : V) -> V {
            return call(
              call(s, "replace", [
                make(global_value("RegExp"), [v("\\s+"), v("g")]),
                v(""),
              ]),
              "trim",
              [],
            )
          }),
        ],
      ),
      "filter",
      [
        v(fn(s : V) -> V {
          return v(
            number(
              count_matches(
                s,
                make(global_value("RegExp"), [v("[\\u4e00-\\u9fff]"), v("g")]),
              ),
            ) >=
            6.0,
          )
        }),
      ],
    )
  } else {
    call(
      call(
        call(body_only, "split", [
          make(global_value("RegExp"), [v("[.!?]+"), v("")]),
        ]),
        "map",
        [v(fn(s : V) -> V { return call(s, "trim", []) })],
      ),
      "filter",
      [
        v(fn(s : V) -> V {
          return v(
            scalar(
              fallback(
                call(s, "match", [
                  make(global_value("RegExp"), [v("[A-Za-z]+"), v("g")]),
                ]),
                () => sequence([]),
              ),
              "length",
            ) >=
            5.0,
          )
        }),
      ],
    )
  }
  if truthy(v(scalar(raw_sents, "length") < 6.0)) {
    return obj([
      ("language", detected_lang),
      ("sentenceCount", prop(raw_sents, "length")),
      ("evaluatedSentenceCount", v(0)),
      ("windowCount", v(0)),
      (
        "turnitin",
        obj([
          ("totalRiskPct", absent),
          ("rawAiPct", absent),
          ("paraphrasedPct", absent),
          ("flaggedWindowCount", v(0)),
          ("flaggedWindows", sequence([])),
        ]),
      ),
      (
        "gptzero",
        obj([
          ("humanPct", absent),
          ("aiPolishedPct", absent),
          ("aiParaphrasedPct", absent),
          ("pureAiPct", absent),
        ]),
      ),
      ("copyleaks", obj([("regularityRisk", absent)])),
      ("originality", obj([("strictRisk", absent)])),
      ("cnki", obj([("structuralRisk", absent)])),
    ])
  }
  let win_size : V = v(6)
  let stride : V = v(3)
  let sent_raw_accum : V = call(global_value("Array"), "from", [
    obj([("length", prop(raw_sents, "length"))]),
    v(fn() -> V { return sequence([]) }),
  ])
  let sent_para_accum : V = call(global_value("Array"), "from", [
    obj([("length", prop(raw_sents, "length"))]),
    v(fn() -> V { return sequence([]) }),
  ])
  let windows : V = sequence([])
  let last_start : V = v(scalar(raw_sents, "length") - number(win_size))
  let starts : V = sequence([])
  for start = v(0)
      truthy(v(number(start) < number(last_start)))
      start = combine(start, stride) {
    call(starts, "push", [start]) |> ignore
  }
  call(starts, "push", [last_start]) |> ignore
  for start in entries(starts) {
    let slice : V = call(raw_sents, "slice", [start, combine(start, win_size)])
    let joined : V = call(slice, "join", [
      if truthy(v(same(detected_lang, v("zh")))) {
        v("。")
      } else {
        v(". ")
      },
    ])
    let lens : V = call(slice, "map", [
      v(fn(s : V) -> V {
        return if truthy(v(same(detected_lang, v("zh")))) {
          count_matches(
            s,
            make(global_value("RegExp"), [v("[\\u4e00-\\u9fff]"), v("g")]),
          )
        } else {
          prop(
            fallback(
              call(s, "match", [
                make(global_value("RegExp"), [v("[A-Za-z]+"), v("g")]),
              ]),
              () => sequence([]),
            ),
            "length",
          )
        }
      }),
    ])
    let mu : V = v(
      number(
        call(lens, "reduce", [
          v(fn(a : V, b : V) -> V { return combine(a, b) }),
          v(0),
        ]),
      ) /
      scalar(lens, "length"),
    )
    let sd : V = calc_sd(lens, mu)
    let cv : V = if truthy(v(number(mu) > 0.0)) {
      v(number(sd) / number(mu))
    } else {
      v(0)
    }
    let tol : V = if truthy(v(same(detected_lang, v("zh")))) {
      v(8)
    } else {
      v(4)
    }
    let consec_unif : V = v(
      scalar(
        call(call(lens, "slice", [v(1)]), "filter", [
          v(fn(l : V, i : V) -> V {
            return v(
              number(
                call(global_value("Math"), "abs", [
                  v(number(l) - number(lookup(lens, i))),
                ]),
              ) <=
              number(tol),
            )
          }),
        ]),
        "length",
      ) /
      (scalar(lens, "length") - 1.0),
    )
    let toks : V = if truthy(v(same(detected_lang, v("zh")))) {
      call(
        call(
          fallback(
            call(joined, "match", [
              make(global_value("RegExp"), [v("[\\u4e00-\\u9fff]"), v("g")]),
            ]),
            () => sequence([]),
          ),
          "map",
          [
            v(fn(__value : V, i : V, a : V) -> V {
              return if truthy(v(number(i) < scalar(a, "length") - 1.0)) {
                combine(lookup(a, i), lookup(a, combine(i, v(1))))
              } else {
                v("")
              }
            }),
          ],
        ),
        "filter",
        [global_value("Boolean")],
      )
    } else {
      fallback(
        call(call(joined, "toLowerCase", []), "match", [
          make(global_value("RegExp"), [v("[a-z]+"), v("g")]),
        ]),
        () => sequence([]),
      )
    }
    let uniq_ratio : V = if truthy(prop(toks, "length")) {
      v(
        number(prop(make(global_value("Set"), [toks]), "size")) /
        scalar(toks, "length"),
      )
    } else {
      v(1)
    }
    let raw_markers : V = if truthy(v(same(detected_lang, v("zh")))) {
      count_matches(
        joined,
        make(global_value("RegExp"), [
          v(
            "(并非|不等于|不代表|不意味着|把(?!握)|若[^。；]{1,20}(则|就)|值得注意的是|综上所述)",
          ),
          v("g"),
        ]),
      )
    } else {
      count_matches(
        joined,
        make(global_value("RegExp"), [
          v(
            "\\b(not merely|not simply|delve|underscore|pivotal|crucial|tapestry|Furthermore,|Moreover,|Additionally,|It is worth noting)\\b",
          ),
          v("gi"),
        ]),
      )
    }
    let para_markers : V = if truthy(v(same(detected_lang, v("zh")))) {
      count_matches(
        joined,
        make(global_value("RegExp"), [
          v(
            "(进行[\\u4e00-\\u9fff]{2,4}|开展[\\u4e00-\\u9fff]{2,4}|实现[\\u4e00-\\u9fff]{2,4}|；)",
          ),
          v("g"),
        ]),
      )
    } else {
      count_matches(
        joined,
        make(global_value("RegExp"), [
          v("(\\brather than\\b|;|serves as|in terms of|with respect to)"),
          v("gi"),
        ]),
      )
    }
    let mut raw_prob : V = v(0.05)
    if truthy(v(number(cv) < 0.28)) {
      ({
        raw_prob = combine(raw_prob, v(0.35))
        raw_prob
      })
      |> ignore
    } else if truthy(v(number(cv) < 0.36)) {
      ({
        raw_prob = combine(raw_prob, v(0.18))
        raw_prob
      })
      |> ignore
    }
    if truthy(v(number(consec_unif) >= 0.6)) {
      ({
        raw_prob = combine(raw_prob, v(0.3))
        raw_prob
      })
      |> ignore
    } else if truthy(v(number(consec_unif) >= 0.4)) {
      ({
        raw_prob = combine(raw_prob, v(0.14))
        raw_prob
      })
      |> ignore
    }
    if truthy(v(number(raw_markers) >= 2.0)) {
      ({
        raw_prob = combine(raw_prob, v(0.25))
        raw_prob
      })
      |> ignore
    } else if truthy(v(same(raw_markers, v(1)))) {
      ({
        raw_prob = combine(raw_prob, v(0.1))
        raw_prob
      })
      |> ignore
    }
    if truthy(
        fallback(
          then_value(v(same(detected_lang, v("zh"))), () => {
            v(number(uniq_ratio) < 0.72)
          }),
          () => {
            then_value(v(same(detected_lang, v("en"))), () => {
              v(number(uniq_ratio) < 0.55)
            })
          },
        ),
      ) {
      ({
        raw_prob = combine(raw_prob, v(0.18))
        raw_prob
      })
      |> ignore
    }
    ({
      raw_prob = call(global_value("Math"), "min", [v(0.99), round2(raw_prob)])
      raw_prob
    })
    |> ignore
    let mut para_prob : V = v(0.04)
    if truthy(
        then_value(v(number(cv) < 0.32), () => v(number(consec_unif) >= 0.4)),
      ) {
      ({
        para_prob = combine(para_prob, v(0.32))
        para_prob
      })
      |> ignore
    }
    if truthy(v(number(para_markers) >= 4.0)) {
      ({
        para_prob = combine(para_prob, v(0.3))
        para_prob
      })
      |> ignore
    } else if truthy(v(number(para_markers) >= 2.0)) {
      ({
        para_prob = combine(para_prob, v(0.14))
        para_prob
      })
      |> ignore
    }
    if truthy(
        then_value(
          then_value(v(number(raw_prob) < 0.55), () => v(number(cv) < 0.35)),
          () => {
            v(
              number(uniq_ratio) >=
              number(
                if truthy(v(same(detected_lang, v("zh")))) {
                  v(0.78)
                } else {
                  v(0.6)
                },
              ),
            )
          },
        ),
      ) {
      ({
        para_prob = combine(para_prob, v(0.16))
        para_prob
      })
      |> ignore
    }
    ({
      para_prob = call(global_value("Math"), "min", [v(0.99), round2(para_prob)])
      para_prob
    })
    |> ignore
    for i = start
        truthy(v(number(i) < number(combine(start, win_size))))
        i = combine(i, v(1)) {
      call(lookup(sent_raw_accum, i), "push", [raw_prob]) |> ignore
      call(lookup(sent_para_accum, i), "push", [para_prob]) |> ignore
    }
    call(windows, "push", [
      obj([
        ("startSent", combine(start, v(1))),
        ("endSent", combine(start, win_size)),
        ("cv", round2(cv)),
        ("consecUnif", round2(consec_unif)),
        ("rawProb", raw_prob),
        ("paraProb", para_prob),
        ("excerpt", call(lookup(slice, v(0)), "slice", [v(0), v(72)])),
      ]),
    ])
    |> ignore
  }
  let mut raw_flagged : V = v(0)
  let mut para_flagged : V = v(0)
  let mut polished_flagged : V = v(0)
  let mut total_flagged : V = v(0)
  for i = v(0)
      truthy(v(number(i) < scalar(raw_sents, "length")))
      i = combine(i, v(1)) {
    let r_arr : V = lookup(sent_raw_accum, i)
    let p_arr : V = lookup(sent_para_accum, i)
    let r_score : V = if truthy(prop(r_arr, "length")) {
      v(
        number(
          call(r_arr, "reduce", [
            v(fn(a : V, b : V) -> V { return combine(a, b) }),
            v(0),
          ]),
        ) /
        scalar(r_arr, "length"),
      )
    } else {
      v(0)
    }
    let p_score : V = if truthy(prop(p_arr, "length")) {
      v(
        number(
          call(p_arr, "reduce", [
            v(fn(a : V, b : V) -> V { return combine(a, b) }),
            v(0),
          ]),
        ) /
        scalar(p_arr, "length"),
      )
    } else {
      v(0)
    }
    let is_raw : V = v(number(r_score) >= 0.55)
    let is_para : V = then_value(v(!truthy(is_raw)), () => {
      v(number(p_score) >= 0.5)
    })
    let is_polished : V = then_value(
      then_value(v(!truthy(is_raw)), () => v(!truthy(is_para))),
      () => {
        fallback(v(number(r_score) >= 0.38), () => v(number(p_score) >= 0.38))
      },
    )
    if truthy(is_raw) {
      ({
        raw_flagged = combine(raw_flagged, v(1))
        raw_flagged
      })
      |> ignore
    }
    if truthy(is_para) {
      ({
        para_flagged = combine(para_flagged, v(1))
        para_flagged
      })
      |> ignore
    }
    if truthy(is_polished) {
      ({
        polished_flagged = combine(polished_flagged, v(1))
        polished_flagged
      })
      |> ignore
    }
    if truthy(fallback(is_raw, () => is_para)) {
      ({
        total_flagged = combine(total_flagged, v(1))
        total_flagged
      })
      |> ignore
    }
  }
  let n : V = prop(raw_sents, "length")
  let turnitin_raw_ai_pct : V = round2(
    v(number(raw_flagged) / number(n) * 100.0),
  )
  let turnitin_paraphrased_pct : V = round2(
    v(number(para_flagged) / number(n) * 100.0),
  )
  let turnitin_total_pct : V = round2(
    v(number(total_flagged) / number(n) * 100.0),
  )
  let gpt_pure_ai_pct : V = turnitin_raw_ai_pct
  let gpt_para_pct : V = turnitin_paraphrased_pct
  let gpt_polished_pct : V = round2(
    v(number(polished_flagged) / number(n) * 100.0),
  )
  let gpt_human_pct : V = round2(
    call(global_value("Math"), "max", [
      v(0),
      v(
        100.0 -
        number(gpt_pure_ai_pct) -
        number(gpt_para_pct) -
        number(gpt_polished_pct),
      ),
    ]),
  )
  let avg_win_raw : V = v(
    number(
      call(windows, "reduce", [
        v(fn(a : V, w : V) -> V { return combine(a, prop(w, "rawProb")) }),
        v(0),
      ]),
    ) /
    number(call(global_value("Math"), "max", [v(1), prop(windows, "length")])),
  )
  let avg_win_para : V = v(
    number(
      call(windows, "reduce", [
        v(fn(a : V, w : V) -> V { return combine(a, prop(w, "paraProb")) }),
        v(0),
      ]),
    ) /
    number(call(global_value("Math"), "max", [v(1), prop(windows, "length")])),
  )
  let low_cv_windows : V = v(
    scalar(
      call(windows, "filter", [
        v(fn(w : V) -> V { return v(number(prop(w, "cv")) < 0.35) }),
      ]),
      "length",
    ) /
    number(call(global_value("Math"), "max", [v(1), prop(windows, "length")])),
  )
  let copyleaks_risk : V = call(global_value("Math"), "min", [
    v(100),
    call(global_value("Math"), "round", [
      v(
        number(
          combine(v(number(avg_win_raw) * 0.6), v(number(low_cv_windows) * 0.4)),
        ) *
        100.0,
      ),
    ]),
  ])
  let originality_risk : V = call(global_value("Math"), "min", [
    v(100),
    call(global_value("Math"), "round", [
      v(
        number(
          combine(v(number(avg_win_raw) * 0.7), v(number(avg_win_para) * 0.3)),
        ) *
        115.0,
      ),
    ]),
  ])
  let cnki_formula : V = count_matches(
    body_only,
    make(global_value("RegExp"), [
      v(
        "(综上所述|总而言之|值得注意的是|显而易见|不仅如此|由此可见)",
      ),
      v("g"),
    ]),
  )
  let cnki_risk : V = call(global_value("Math"), "min", [
    v(100),
    call(global_value("Math"), "round", [
      combine(
        combine(
          v(number(turnitin_total_pct) * 0.6),
          v(number(low_cv_windows) * 35.0),
        ),
        call(global_value("Math"), "min", [v(20), v(number(cnki_formula) * 4.0)]),
      ),
    ]),
  ])
  let flagged_windows : V = call(
    call(
      call(windows, "filter", [
        v(fn(w : V) -> V {
          return fallback(v(number(prop(w, "rawProb")) >= 0.55), () => {
            v(number(prop(w, "paraProb")) >= 0.5)
          })
        }),
      ]),
      "sort",
      [
        v(fn(a : V, b : V) -> V {
          return v(
            number(
              call(global_value("Math"), "max", [
                prop(b, "rawProb"),
                prop(b, "paraProb"),
              ]),
            ) -
            number(
              call(global_value("Math"), "max", [
                prop(a, "rawProb"),
                prop(a, "paraProb"),
              ]),
            ),
          )
        }),
      ],
    ),
    "slice",
    [v(0), v(6)],
  )
  return obj([
    ("language", detected_lang),
    ("sentenceCount", n),
    ("evaluatedSentenceCount", n),
    ("windowCount", prop(windows, "length")),
    (
      "turnitin",
      obj([
        ("totalRiskPct", turnitin_total_pct),
        ("rawAiPct", turnitin_raw_ai_pct),
        ("paraphrasedPct", turnitin_paraphrased_pct),
        (
          "flaggedWindowCount",
          prop(
            call(windows, "filter", [
              v(fn(w : V) -> V {
                return fallback(v(number(prop(w, "rawProb")) >= 0.55), () => {
                  v(number(prop(w, "paraProb")) >= 0.5)
                })
              }),
            ]),
            "length",
          ),
        ),
        ("flaggedWindows", flagged_windows),
      ]),
    ),
    (
      "gptzero",
      obj([
        ("humanPct", gpt_human_pct),
        ("aiPolishedPct", gpt_polished_pct),
        ("aiParaphrasedPct", gpt_para_pct),
        ("pureAiPct", gpt_pure_ai_pct),
      ]),
    ),
    ("copyleaks", obj([("regularityRisk", copyleaks_risk)])),
    ("originality", obj([("strictRisk", originality_risk)])),
    (
      "cnki",
      obj([
        ("structuralRisk", cnki_risk),
        ("formulaicTransitions", cnki_formula),
      ]),
    ),
  ])
}

///|
#export_name("initialize")
pub fn initialize(_bindings : V) -> V {
  k_zh_benchmark.val = obj([
    ("sharedRatioMin", v(0.7)),
    ("sharedRatioMax", v(0.85)),
    ("baPer10k", v(0.33)),
    ("ruoZePer10k", v(0.11)),
    ("budengPer10k", v(0)),
    ("bunengPer10k", v(2.33)),
    ("bushiPer10k", v(2.66)),
    ("erfeiPer10k", v(2.77)),
    ("keAdjPer10k", v(5.32)),
    ("kenengPer10k", v(13.52)),
    ("theoryVerbPer10k", v(12)),
    ("avgSentMin", v(30)),
    ("avgSentMax", v(55)),
    ("runOnRatioMax", v(0.08)),
    ("choppyRatioMax", v(0.15)),
    ("triadPer10kMax", v(65)),
    ("semicolonPer10kMax", v(28)),
    ("shellVerbPer10kMax", v(10)),
    ("maxOpenerRepeat", v(4)),
    ("passivePer10kMax", v(14)),
  ])
  k_en_benchmark.val = obj([
    ("avgSentMin", v(16)),
    ("avgSentMax", v(28)),
    ("burstinessMin", v(0.4)),
    ("semicolonPer10kMax", v(16)),
    ("emDashPer10kMax", v(5)),
    ("ratherThanPer10kMax", v(5)),
    ("transitionPer10kMax", v(4)),
    ("shellPhrasePer10kMax", v(4)),
    ("fillerAdjPer10kMax", v(3)),
    ("maxOpenerRepeat", v(4)),
    ("passiveRatioMax", v(0.35)),
  ])
  k_shared_patterns.val = sequence([
    make(global_value("RegExp"), [v("组织"), v("g")]),
    make(global_value("RegExp"), [v("机制"), v("g")]),
    make(global_value("RegExp"), [v("能力"), v("g")]),
    make(global_value("RegExp"), [v("绩效"), v("g")]),
    make(global_value("RegExp"), [v("情境"), v("g")]),
    make(global_value("RegExp"), [v("边界"), v("g")]),
    make(global_value("RegExp"), [v("成本"), v("g")]),
    make(global_value("RegExp"), [v("治理"), v("g")]),
    make(global_value("RegExp"), [v("知识"), v("g")]),
    make(global_value("RegExp"), [v("学习"), v("g")]),
    make(global_value("RegExp"), [v("(协同|协调)"), v("g")]),
    make(global_value("RegExp"), [v("决策"), v("g")]),
    make(global_value("RegExp"), [v("创新"), v("g")]),
    make(global_value("RegExp"), [v("创业"), v("g")]),
    make(global_value("RegExp"), [v("主体"), v("g")]),
    make(global_value("RegExp"), [v("算法"), v("g")]),
    make(global_value("RegExp"), [v("数据"), v("g")]),
    make(global_value("RegExp"), [v("演化"), v("g")]),
    make(global_value("RegExp"), [v("韧性"), v("g")]),
    make(global_value("RegExp"), [v("资源"), v("g")]),
    make(global_value("RegExp"), [v("信任"), v("g")]),
    make(global_value("RegExp"), [v("惯例"), v("g")]),
    make(global_value("RegExp"), [v("价值创造"), v("g")]),
    make(global_value("RegExp"), [
      v("(人机协同|人机协作|人机协调)"),
      v("g"),
    ]),
    make(global_value("RegExp"), [v("数字创业"), v("g")]),
  ])
  k_bridge_anchors.val = sequence([
    sequence([
      v("数字创业"),
      make(global_value("RegExp"), [v("数字创业"), v("g")]),
    ]),
    sequence([
      v("人机协同/协作"),
      make(global_value("RegExp"), [
        v("(人机协同|人机协作|人机协调)"),
        v("g"),
      ]),
    ]),
    sequence([v("治理"), make(global_value("RegExp"), [v("治理"), v("g")])]),
    sequence([
      v("价值创造"),
      make(global_value("RegExp"), [v("价值创造"), v("g")]),
    ]),
    sequence([v("创新"), make(global_value("RegExp"), [v("创新"), v("g")])]),
    sequence([v("主体"), make(global_value("RegExp"), [v("主体"), v("g")])]),
    sequence([v("惯例"), make(global_value("RegExp"), [v("惯例"), v("g")])]),
    sequence([v("韧性"), make(global_value("RegExp"), [v("韧性"), v("g")])]),
  ])
  k_new_concept_patterns.val = sequence([
    make(global_value("RegExp"), [v("(OPC|一人公司)"), v("g")]),
    make(global_value("RegExp"), [v("智能体"), v("g")]),
    make(global_value("RegExp"), [v("创始人"), v("g")]),
    make(global_value("RegExp"), [v("协调质量"), v("g")]),
    make(global_value("RegExp"), [v("智能体密度"), v("g")]),
    make(global_value("RegExp"), [v("(组织杠杆|TOL)"), v("g")]),
    make(global_value("RegExp"), [v("记忆资产"), v("g")]),
    make(global_value("RegExp"), [v("学习资产"), v("g")]),
    make(global_value("RegExp"), [v("结构资产"), v("g")]),
    make(global_value("RegExp"), [v("OPC-MM"), v("g")]),
    make(global_value("RegExp"), [v("OPEM"), v("g")]),
    make(global_value("RegExp"), [v("控制前移"), v("g")]),
    make(global_value("RegExp"), [v("约束工程"), v("g")]),
    make(global_value("RegExp"), [v("分形同构"), v("g")]),
    make(global_value("RegExp"), [v("PMTE"), v("g")]),
    make(global_value("RegExp"), [v("认知杠杆"), v("g")]),
    make(global_value("RegExp"), [v("自举能力"), v("g")]),
  ])
  k_theory_verbs.val = sequence([
    sequence([v("构建"), make(global_value("RegExp"), [v("构建"), v("g")])]),
    sequence([v("揭示"), make(global_value("RegExp"), [v("揭示"), v("g")])]),
    sequence([v("探讨"), make(global_value("RegExp"), [v("探讨"), v("g")])]),
    sequence([v("梳理"), make(global_value("RegExp"), [v("梳理"), v("g")])]),
    sequence([v("阐明"), make(global_value("RegExp"), [v("阐明"), v("g")])]),
    sequence([v("厘清"), make(global_value("RegExp"), [v("厘清"), v("g")])]),
  ])
  k_method_verbs.val = sequence([
    make(global_value("RegExp"), [v("检验"), v("g")]),
    make(global_value("RegExp"), [v("测量"), v("g")]),
    make(global_value("RegExp"), [v("评估"), v("g")]),
    make(global_value("RegExp"), [v("验证"), v("g")]),
  ])
  obj([
    ("ZH_BENCHMARK", k_zh_benchmark.val),
    ("EN_BENCHMARK", k_en_benchmark.val),
    ("evaluateAcademicText", v(evaluate_academic_text)),
    ("evaluateEnglishAcademicText", v(evaluate_english_academic_text)),
    ("evaluateSlidingWindowDetectors", v(evaluate_sliding_window_detectors)),
  ])
}
