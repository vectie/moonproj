///|
fn status_badge(label : String, tone~ : String = "neutral") -> @html.Html {
  span(class="status-badge status-\{tone}", label)
}

///|
fn primary_button(
  emit : @rabbita.Emit[Msg],
  message : Msg,
  label : String,
) -> @html.Html {
  button(
    type_="button",
    class="button button-primary",
    on_click=emit(message),
    label,
  )
}

///|
fn secondary_button(
  emit : @rabbita.Emit[Msg],
  message : Msg,
  label : String,
) -> @html.Html {
  button(
    type_="button",
    class="button button-secondary",
    on_click=emit(message),
    label,
  )
}

///|
fn page_intro(page : Page, action : @html.Html) -> @html.Html {
  header(class="page-intro") <| [
    h1(page_title(page)),
    action,
  ]
}

///|
fn app_link(
  emit : @rabbita.Emit[Msg],
  page : Page,
  current : Page,
) -> @html.Html {
  button(
    type_="button",
    class="app-link",
    attrs=@html.Attrs::build()
      .aria_current(
        if current == page || (current == Legal && page == Company) {
          "page"
        } else {
          "false"
        },
      )
      .data_set("route", page_route_token(page)),
    on_click=emit(
      if page == Workspace {
        WorkspaceAction(Flow)
      } else {
        Navigate(page)
      },
    ),
  ) <| [
    opc_glyph(page_glyph(page)),
    span(page_title(page)),
  ]
}

///|
fn app_launcher(emit : @rabbita.Emit[Msg], model : Model) -> @html.Html {
  let items = nav_items()
  div(class="app-launcher") <| [
    button(
      type_="button",
      class="workspace-quiet-button app-launch",
      attrs=@html.Attrs::build()
        .aria_controls("primary-sidebar")
        .aria_expanded(if model.mobile_nav { "true" } else { "false" })
        .aria_label(
          if model.mobile_nav {
            "关闭应用菜单"
          } else {
            "打开应用菜单"
          },
        ),
      on_click=emit(ToggleMobileNav),
    ) <| [
      opc_glyph("menu"),
      span("应用"),
    ],
    button(
      type_="button",
      class="launcher-dismiss",
      hidden=!model.mobile_nav,
      attrs=@html.Attrs::build().aria_label("关闭应用菜单").tabindex(-1),
      on_click=emit(ToggleMobileNav),
      "",
    ),
    nav(
      class="launcher-list",
      hidden=!model.mobile_nav,
      attrs=@html.Attrs::build()
        .id("primary-sidebar")
        .aria_label("全部应用"),
    ) <| [
      ..["工作", "产品与计划", "公司"].map(group => {
        section(class="launcher-group") <| [
          strong(group),
          if group == "工作" {
            a(class="app-link", href="./ventures.html", escape=true, [
              opc_glyph("overview"),
              span("产业探索"),
            ])
          } else {
            @html.nothing
          },
          ..items
          .filter(i => i.group == group)
          .map(i => app_link(emit, i.page, model.page)),
        ]
      }),
      details(
        class="launcher-practice",
        open=!rehearsal_kind(model.page).is_empty(),
      ) <| [
        summary("演练与样例"),
        div <| items
        .filter(i => i.group == "演练")
        .map(i => app_link(emit, i.page, model.page)),
      ],
      button(
        type_="button",
        class="workspace-quiet-button launcher-mode",
        attrs=@html.Attrs::build().aria_pressed(
          if model.moon_mode {
            "true"
          } else {
            "false"
          },
        ),
        on_click=emit(SetMoonMode(!model.moon_mode)),
        if model.moon_mode {
          "关闭 Moon 专案模式"
        } else {
          "启用 Moon 专案模式"
        },
      ),
    ],
  ]
}

///|
fn rehearsal_notice(page : Page) -> @html.Html {
  let kind = rehearsal_kind(page)
  if kind.is_empty() {
    return @html.nothing
  }
  div(class="practice-notice", attrs=@html.Attrs::build().role("note")) <| [
    strong(kind),
    span(
      if kind == "只读样例" {
        "示例数据，不代表公司实际状态。"
      } else {
        "仅在本次会话中生效，不写入正式业务记录。"
      },
    ),
  ]
}

///|
fn notice_view(emit : @rabbita.Emit[Msg], notice : String) -> @html.Html {
  if notice.is_empty() {
    @html.nothing
  } else {
    div(
      class="notice",
      attrs=@html.Attrs::build()
        .role("status")
        .aria_label("操作结果")
        .aria_live("polite")
        .aria_atomic("true"),
    ) <| [
      p(notice),
      button(
        type_="button",
        class="notice-close",
        attrs=@html.Attrs::build().aria_label("关闭提示"),
        on_click=emit(DismissNotice),
        "关闭",
      ),
    ]
  }
}

///|
fn system_setup(
  emit : @rabbita.Emit[Msg],
  title : String,
  description : String,
  complete : Bool,
  message : Msg,
) -> @html.Html {
  article(class=if complete { "system-setup is-ready" } else { "system-setup" }) <| [
    div(class="system-setup-copy") <| [
      strong(title),
      p(description),
    ],
    if complete {
      status_badge("空台账已启用", tone="accent")
    } else {
      button(
        type_="button",
        class="button button-secondary",
        attrs=@html.Attrs::build().aria_label("建立\{title}台账"),
        on_click=emit(message),
        "建立台账",
      )
    },
  ]
}
