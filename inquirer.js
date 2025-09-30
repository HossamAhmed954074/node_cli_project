import inquirer from "inquirer";
import {  saveCourse, deleteCoursebyIndex} from "./manage_file.js";

const question = () =>
  inquirer
    .prompt([
      {
        type: "input",
        message: "What is your favorite programming language?",
        name: "PROGRAMMING_LANGUAGE",
        default: "JavaScript",
      },
      {
        type: "input",
        message: "What is course title?",
        name: "COURSE_TITLE",
        default: "js",
      },
      {
        type: "input",
        message: "What is course price?",
        name: "COURSE_PRICE",
        default: "100",
      },
      {
        type: "input",
        message: "What is course discount?",
        name: "COURSE_DISCOUNT",
        default: "0",
      },
    ])
    .then((answers) => {
      saveCourse(
        answers
      );
    });

const deleteCourse = () =>
  inquirer
    .prompt([
      {
        type: "input",
        message: "Enter the index of the course to delete:",
        name: "COURSE_INDEX",
      },
    ])
    .then((answers) => {
      deleteCoursebyIndex(answers.COURSE_INDEX);
    });

export { question, deleteCourse };