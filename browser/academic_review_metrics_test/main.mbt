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
  number,
  same,
  obj,
  merge,
  sequence,
  entries,
  type_name,
  absent,
}

///|
let api_bindings : V = obj([])

///|
#export_name("initialize")
pub fn initialize(bindings : V) -> V {
  ignore(merge([api_bindings, bindings]))
  invoke(prop(prop(api_bindings, "dependency_1"), "default"), [
    v(
      "evaluateAcademicText flags defensive phrasing, triads, and missing community bridges",
    ),
    v(fn() -> V {
      let weak : V = call(
        sequence([
          v(
            "本研究把智能体密度当作核心变量，进行系统分析、开展深度调查、实现全面提升。",
          ),
          v(
            "这不等于模型能力，也不代表必然成功，并非传统理论；A、B和C；D、E和F；G、H和I。",
          ),
          v("若数据不足，则不能得出结论。"),
          v(
            "OPC通过可观测、可重复、可校验、可定位、可复用的方式运行。",
          ),
        ]),
        "join",
        [v("\n")],
      )
      let report : V = invoke(
        prop(prop(api_bindings, "dependency_2"), "evaluateAcademicText"),
        [weak],
      )
      call(prop(prop(api_bindings, "dependency_0"), "default"), "ok", [
        v(
          number(
            prop(
              prop(prop(report, "dimensions"), "defensiveRestraint"),
              "score",
            ),
          ) <
          70.0,
        ),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_0"), "default"), "ok", [
        v(
          number(
            prop(prop(prop(report, "dimensions"), "bridgeCoverage"), "score"),
          ) <
          30.0,
        ),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_0"), "default"), "ok", [
        v(
          number(prop(prop(prop(report, "dimensions"), "antiAiStyle"), "score")) <
          70.0,
        ),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_1"), "default"), [
    v(
      "evaluateAcademicText rewards balanced community bridges, theory verbs, epistemic rigor, and clean anti-AI rhythm",
    ),
    v(fn() -> V {
      let strong : V = call(
        sequence([
          v(
            "首先，在数字创业情境下，人机协同与组织治理成为企业价值创造与创新演化的关键机制（张志学等，2024）[1]。",
          ),
          v(
            "然而，既有文献尚未梳理组织记忆与组织惯例如何作用于单人主体；因此，本研究构建组织杠杆理论框架，探讨协调质量如何提升组织韧性[2]。",
          ),
          v(
            "进一步地，本研究揭示数字创业中资源整合与算法治理的内在机制，阐明边界条件与证伪标准，并厘清核心构念（Walsh & Ungson, 1991）[3]。",
          ),
          v(
            "2025年调研覆盖30家样本，实证部分通过稳健性检验排查替代解释与内生性，检验组织惯例对持续价值创造的作用[4]。",
          ),
        ]),
        "join",
        [v("\n")],
      )
      let report : V = invoke(
        prop(prop(api_bindings, "dependency_2"), "evaluateAcademicText"),
        [strong],
      )
      call(prop(prop(api_bindings, "dependency_0"), "default"), "equal", [
        prop(prop(prop(report, "dimensions"), "defensiveRestraint"), "score"),
        v(100),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_0"), "default"), "equal", [
        prop(prop(prop(report, "dimensions"), "bridgeCoverage"), "score"),
        v(100),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_0"), "default"), "equal", [
        prop(prop(prop(report, "dimensions"), "epistemicRigor"), "score"),
        v(100),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_0"), "default"), "equal", [
        prop(prop(prop(report, "dimensions"), "cohesionVariety"), "score"),
        v(100),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_0"), "default"), "ok", [
        v(
          number(
            prop(prop(prop(report, "dimensions"), "discourseVerbs"), "score"),
          ) >=
          80.0,
        ),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_0"), "default"), "ok", [
        v(number(prop(report, "overall")) >= 85.0),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_1"), "default"), [
    v(
      "evaluateEnglishAcademicText flags semicolon chains, passive bloat, and AI transition openers",
    ),
    v(fn() -> V {
      let weak : V = call(
        sequence([
          v(
            "This chapter examines coordination; it further explores memory; it also evaluates performance; it finally reviews resilience.",
          ),
          v(
            "This chapter shows that AI is not merely a tool; Moreover, it serves as a comprehensive and robust framework.",
          ),
          v(
            "This chapter argues that founders face limits; Additionally, it plays a pivotal role in terms of governance.",
          ),
          v(
            "This chapter concludes with empirical tests; Ultimately, it provides a framework for future studies.",
          ),
          v(
            "This chapter summarizes the key takeaways for practitioners and scholars alike.",
          ),
        ]),
        "join",
        [v("\n")],
      )
      let report : V = invoke(
        prop(prop(api_bindings, "dependency_2"), "evaluateEnglishAcademicText"),
        [weak],
      )
      call(prop(prop(api_bindings, "dependency_0"), "default"), "ok", [
        v(
          number(prop(prop(prop(report, "dimensions"), "antiAiStyle"), "score")) <
          70.0,
        ),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_0"), "default"), "ok", [
        v(
          number(
            prop(
              prop(prop(report, "dimensions"), "antiAiStyle"),
              "maxOpenerRepeat",
            ),
          ) >=
          3.0,
        ),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_0"), "default"), "equal", [
        v(
          type_name(
            prop(
              prop(prop(report, "dimensions"), "voiceClarity"),
              "passiveRatio",
            ),
          ),
        ),
        v("number"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_0"), "default"), "equal", [
        v(
          type_name(
            prop(prop(prop(report, "dimensions"), "epistemicRigor"), "score"),
          ),
        ),
        v("number"),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_1"), "default"), [
    v(
      "evaluateSlidingWindowDetectors flags uniform AI windows and clears varied human prose",
    ),
    v(fn() -> V {
      let robotic : V = call(
        sequence([
          v(
            "值得注意的是，本研究把智能体密度作为核心变量进行系统分析。",
          ),
          v(
            "综上所述，这一框架并不等于模型能力，也不代表必然获得成功。",
          ),
          v(
            "与此同时，组织记忆并非传统理论，而是新的协调机制与结构要素。",
          ),
          v(
            "进一步来看，若样本数据不足，则不能得出稳健的因果推断结论。",
          ),
          v(
            "由此可见，企业边界的变化把生产成本转化为监督与协调成本。",
          ),
          v(
            "总体来看，该模型通过多源数据检验协调质量与绩效之间的关联。",
          ),
          v(
            "综上所述，这一研究为理解单人组织提供了系统化的理论框架。",
          ),
        ]),
        "join",
        [v("")],
      )
      let rep : V = invoke(
        prop(
          prop(api_bindings, "dependency_2"),
          "evaluateSlidingWindowDetectors",
        ),
        [robotic, v("zh")],
      )
      call(prop(prop(api_bindings, "dependency_0"), "default"), "ok", [
        v(number(prop(prop(rep, "turnitin"), "totalRiskPct")) >= 50.0),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_0"), "default"), "ok", [
        v(number(prop(prop(rep, "turnitin"), "flaggedWindowCount")) >= 1.0),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_0"), "default"), "ok", [
        v(number(prop(prop(rep, "cnki"), "structuralRisk")) >= 40.0),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_1"), "default"), [
    v(
      "the simulator abstains on short samples and includes the final eligible sentences",
    ),
    v(fn() -> V {
      let sentence : V = v(
        "Furthermore, this study develops a comprehensive framework for organizational change.",
      )
      let text : V = v(fn(n : V) -> V {
        return call(
          call(invoke(global_value("Array"), [n]), "fill", [sentence]),
          "join",
          [v(" ")],
        )
      })
      let short : V = invoke(
        prop(
          prop(api_bindings, "dependency_2"),
          "evaluateSlidingWindowDetectors",
        ),
        [invoke(text, [v(5)]), v("en")],
      )
      call(prop(prop(api_bindings, "dependency_0"), "default"), "equal", [
        prop(short, "evaluatedSentenceCount"),
        v(0),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_0"), "default"), "equal", [
        prop(prop(short, "gptzero"), "humanPct"),
        absent,
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_0"), "default"), "equal", [
        prop(prop(short, "turnitin"), "totalRiskPct"),
        absent,
      ])
      |> ignore
      for
        element_3686 in entries(
          sequence([
            sequence([v(6), v(1)]),
            sequence([v(7), v(2)]),
            sequence([v(8), v(2)]),
            sequence([v(9), v(2)]),
            sequence([v(10), v(3)]),
          ]),
        ) {
        let group_3686 : V = element_3686
        let n : V = opt(group_3686, "0")
        let windows : V = opt(group_3686, "1")
        let report : V = invoke(
          prop(
            prop(api_bindings, "dependency_2"),
            "evaluateSlidingWindowDetectors",
          ),
          [invoke(text, [n]), v("en")],
        )
        call(prop(prop(api_bindings, "dependency_0"), "default"), "equal", [
          prop(report, "evaluatedSentenceCount"),
          n,
        ])
        |> ignore
        call(prop(prop(api_bindings, "dependency_0"), "default"), "equal", [
          prop(report, "windowCount"),
          windows,
        ])
        |> ignore
        call(prop(prop(api_bindings, "dependency_0"), "default"), "ok", [
          call(prop(prop(report, "turnitin"), "flaggedWindows"), "some", [
            v(fn(window : V) -> V { return v(same(prop(window, "endSent"), n)) }),
          ]),
        ])
        |> ignore
      }
      undef()
    }),
  ])
  |> ignore
  obj([])
}
