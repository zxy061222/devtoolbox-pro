import yaml from "js-yaml";

export function yamlToJson(input: string): { result: string; error?: string } {
  try {
    const parsed = yaml.load(input);
    return { result: JSON.stringify(parsed, null, 2) };
  } catch (e) {
    return { result: "", error: e instanceof Error ? e.message : "Invalid YAML" };
  }
}

export function jsonToYaml(input: string): { result: string; error?: string } {
  try {
    const parsed = JSON.parse(input);
    return { result: yaml.dump(parsed, { indent: 2, lineWidth: -1 }) };
  } catch (e) {
    return { result: "", error: e instanceof Error ? e.message : "Invalid JSON" };
  }
}