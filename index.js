#!/usr/bin/env node
import { Command } from "commander";
import { question , deleteCourse} from "./inquirer.js";
import { listCourses } from "./manage_file.js";
const program = new Command();

program
  .name("cli-project")
  .description("CLI to some JavaScript string utilities")
  .version("1.0.0");
program
  .command("add")
  .alias("a")
  .description("save course")
  .action(() => {
    question();
  });

program
  .command("list")
  .alias("l")
  .description("list courses")
  .action(() => {
    listCourses();
  });

  program
  .command("delete")
  .alias("d")
  .description("delete course")
    .action(() => {
    deleteCourse();
  });

program.parse(process.argv);
