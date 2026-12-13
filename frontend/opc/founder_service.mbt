///|
// No task snapshots here. Only the explicitly authored method is reusable.
// Outcome and time belong to the founder, not to the next brief.
fn service_key(model : Model, project : String) -> String {
  let actor = model.today.actor
  if actor.is_empty() ||
    actor != model.dispatch_task_actor_id ||
    project.is_empty() {
    return ""
  }
  "moonproj.services.v1:" +
  dispatch_url_encode(actor) +
  ":" +
  dispatch_url_encode(project)
}

///|
fn service_list(key : String) -> Array[Json] {
  if key.is_empty() {
    return []
  }
  let data = @json.parse(dispatch_selection_read(key)) catch { _ => return [] }
  dispatch_continuation_array(data, "services")
}

///|
fn service_method(form : PacketStudio) -> Json {
  let fields : Map[String, Json] = Map([])
  for key in ["service", "audience", "inputs", "outputs", "approach", "lesson"] {
    fields[key] = Json::string(form.value(key).trim().to_owned())
  }
  Json::object(fields)
}

///|
fn save_service(model : Model) -> String {
  let form = model.packet.studio
  let key = service_key(model, model.dispatch_task_project_id)
  if form.mode != Recipe ||
    key.is_empty() ||
    packet_accepted_id(model) != form.report {
    return "请先核对已验收版本和当前项目。"
  }
  let recipe_data = service_method(form)
  for field in ["service", "audience", "inputs", "outputs", "approach"] {
    if products_text(recipe_data, field).is_empty() {
      return "请补全服务、对象、材料、交付文件和做法。"
    }
  }
  let prior = service_list(key)
  let name = products_text(recipe_data, "service")
  if prior.any(r => {
      products_text(products_field(r, "method"), "service") == name
    }) {
    return "已有同名服务，请给新做法起个不同的名字。"
  }
  let entry : Json = {
    "method": recipe_data,
    "outcome": form.value("outcome"),
    "effort": form.value("effort"),
  }
  let data : Json = { "services": [entry, ..prior] }
  founder_remember(key, data.stringify())
  if service_list(key).get(0) == Some(entry) {
    "已存到本机。新建目标时可选用这项服务。"
  } else {
    "本机未能保存，请检查浏览器存储。"
  }
}

///|
fn service_view(
  emit : @rabbita.Emit[Msg],
  form : PacketStudio,
) -> Array[@html.Html] {
  [
    small(
      "只写可复用的做法，不要填客户姓名、历史事实或报价。保存在本机、本项目。",
    ),
    studio_field(emit, form, "service", "服务名称", "例如：研究简报"),
    studio_field(
      emit, form, "audience", "适用对象", "需要选择供应商的团队",
    ),
    studio_field(
      emit, form, "inputs", "需要的材料", "需求说明、候选资料",
    ),
    studio_field(
      emit, form, "outputs", "交付文件", "简报.md、对照表.md",
    ),
    studio_field(
      emit,
      form,
      "approach",
      "分工与验收方法",
      "研究员列出取舍，负责人核对出处",
      long=true,
    ),
    studio_field(
      emit, form, "lesson", "反馈带来的改进（可选）", "下次要多做或省掉什么？",
    ),
    studio_field(
      emit, form, "outcome", "对方采用情况（仅自己可见）", "未确认、采用或退回原因",
    ),
    studio_field(
      emit, form, "effort", "实际投入（仅自己可见）", "动手分钟、返工次数、漏项",
    ),
    primary_button(emit, PacketAction(Studio(SaveRecipe)), "保存服务"),
  ]
}

///|
fn service_apply(draft : DispatchDraft, recipe_data : Json) -> DispatchDraft {
  let lesson = products_text(recipe_data, "lesson")
  let criteria = "面向：" +
    products_text(recipe_data, "audience") +
    "\n需要提供：" +
    products_text(recipe_data, "inputs") +
    "\n" +
    products_text(recipe_data, "approach") +
    (if lesson.is_empty() { "" } else { "\n本次留意：" + lesson })
  {
    ..draft,
    title: products_text(recipe_data, "service"),
    acceptance: founder_update_criteria(
      criteria,
      "files",
      products_text(recipe_data, "outputs"),
    ),
  }
}

///|
fn service_available(draft : DispatchDraft) -> Bool {
  draft.state == "editing" &&
  draft.task_type == Some("key_node") &&
  draft.title.is_empty() &&
  draft.acceptance.is_empty()
}

///|
fn service_picker(emit : @rabbita.Emit[Msg], model : Model) -> @html.Html {
  guard dispatch_active_draft(model) is Some(draft) && service_available(draft) else {
    return @html.nothing
  }
  let recipes = service_list(service_key(model, draft.project_id))
  if recipes.is_empty() {
    return @html.nothing
  }
  details(class="journey-details") <| [
    summary("从已有服务开始"),
    ..recipes.map(r => {
      let recipe_data = products_field(r, "method")
      let name = products_text(recipe_data, "service")
      let result = [products_text(r, "outcome"), products_text(r, "effort")]
        .filter(s => !s.is_empty())
        .join(" · ")
      div <| [
        secondary_button(emit, DraftAction(Input("service", name)), name),
        p(
          products_text(recipe_data, "audience") +
          " · " +
          products_text(recipe_data, "outputs"),
        ),
        if result.is_empty() {
          @html.nothing
        } else {
          small("上次记录：" + result)
        },
      ]
    }),
  ]
}
