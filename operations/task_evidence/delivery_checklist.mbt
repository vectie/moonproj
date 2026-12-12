///|
pub fn founder_checklist(acceptance : String) -> (String, String) {
  guard acceptance.strip_prefix("交付文件：") is Some(list) else {
    return ("", acceptance)
  }
  match list.find("。") {
    Some(i) => (list[:i].to_owned(), list[i + 1:].to_owned())
    None => (list.to_owned(), "")
  }
}

///|
pub fn founder_expected(acceptance : String) -> Array[String] {
  let (names, _) = founder_checklist(acceptance)
  names
  .replace_all(old="，", new="、")
  .replace_all(old=",", new="、")
  .split("、")
  .map(x => x.trim().to_owned())
  .filter(x => !x.is_empty())
  .to_array()
}
