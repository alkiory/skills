import assert from "node:assert/strict";
import test from "node:test";
import { skills } from "../src/data/skills.ts";

test("the authored skills catalog has complete, unique entries", () => {
  assert.ok(skills.length >= 9, "the catalog can grow as skills are added");

  const slugs = new Set();
  for (const skill of skills) {
    assert.ok(skill.slug, "each skill has a slug");
    assert.ok(skill.name, `${skill.slug} has a name`);
    assert.ok(skill.category, `${skill.slug} has a category`);
    assert.ok(skill.description, `${skill.slug} has a description`);
    assert.ok(!slugs.has(skill.slug), `${skill.slug} is unique`);
    slugs.add(skill.slug);
  }

  const publicSkill = skills.find((skill) => skill.slug === "custom-design-lab");
  assert.deepEqual(
    {
      surface: publicSkill?.surface,
      version: publicSkill?.version,
      license: publicSkill?.license,
      repositoryUrl: publicSkill?.repositoryUrl,
    },
    {
      surface: "public",
      version: "0.2.0",
      license: "MIT",
      repositoryUrl: "https://github.com/alkiory/custom-design-lab",
    },
  );

  assert.ok(skills.filter((skill) => skill.surface === "local").length >= 8);
});
