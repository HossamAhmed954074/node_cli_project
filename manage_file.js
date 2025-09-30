import fs from "fs";

const filepath = "data.json";

function saveCourse(answers) {
  if (!fs.existsSync(filepath)) {
    fs.writeFile(filepath, JSON.stringify([answers]), () => {
      console.log("Course was added");
    });
  } else {
    const data = fs.readFileSync(filepath, "utf-8");
    if (data.length == 0) {
      var json = [];
      json.push(answers);
      fs.writeFileSync(filepath, JSON.stringify(json));
      console.log("Course was added");
    } else {
      var json = JSON.parse(data);
      json.push(answers);
      fs.writeFileSync(filepath, JSON.stringify(json));
      console.log("Course was added");
    }
  }
}

function listCourses() {
   fs.readFile(filepath, "utf-8", (err, data) => {
        if (err) {
          console.log("Error reading file:", err);
          return;
        }
        console.table(JSON.parse(data));
   });
   
}

function deleteCoursebyIndex(index) {
    fs.readFile(filepath, "utf-8", (err, data) => {
        if (err) {
            console.log("Error reading file:", err);
            return;
        }
        const courses = JSON.parse(data);
        if (index < 0 || index >= courses.length) {
            console.log("Invalid course index.");
            return;
        }
        courses.splice(index, 1);
        fs.writeFile(filepath, JSON.stringify(courses), (err) => {
            if (err) {
                console.log("Error writing file:", err);
                return;
            }
            console.log("Course deleted successfully.");
        });
    });
}

export { saveCourse, listCourses , deleteCoursebyIndex};
