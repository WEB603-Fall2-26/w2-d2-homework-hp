export const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export const TodoData = [
        [
          {"id": 1, "title": "Plan the week", "note": "Block time for studio work and studying."},
          {"id": 2, "title": "Prep lunches", "note": "Pack enough for the first few workdays."},
          {"id": 3, "title": "Check deadlines", "note": "Check the course portal and personal calendar."}
        ],
        [
          {"id": 1, "title": "Review project drawings", "note": "Start with the latest issued set."},
          {"id": 2, "title": "Organize meeting notes", "note": "Pull action items into the project tracker."},
          {"id": 3, "title": "Study React components", "note": "Compare function and class components."}
        ],
        [
          {"id": 1, "title": "Check drawing revisions", "note": "Verify the latest issue date before comparing sheets."},
          {"id": 2, "title": "Reply to coordination emails", "note": "Summarize what changed and who owns the next step."},
          {"id": 3, "title": "Practice JSX", "note": "Render a heading and a JSX list."}
        ],
        [
          {"id": 1, "title": "Review consultant comments", "note": "Group comments by discipline."},
          {"id": 2, "title": "Update task tracker", "note": "Add an owner and due date to each open task."},
          {"id": 3, "title": "Practice class state", "note": "Use setState to update a displayed value."}
        ],
        [
          {"id": 1, "title": "Prepare drawing markups", "note": "Check each note points to the right detail."},
          {"id": 2, "title": "Review upcoming deadlines", "note": "Review the next seven days."},
          {"id": 3, "title": "Finish discussion post", "note": "Read the prompt and verify each question is answered."}
        ],
        [
          {"id": 1, "title": "Back up project files", "note": "Save a dated copy of the current drawing set."},
          {"id": 2, "title": "Review weekly progress", "note": "Check off closed items and carry forward open items."},
          {"id": 3, "title": "Test homework examples", "note": "Try the list on a narrow browser window."}
        ],
        [
          {"id": 1, "title": "Study for the ARE", "note": "Review one contract topic and do a practice question."},
          {"id": 2, "title": "Build the shopping cart", "note": "Use a class parent to hold product quantities."},
          {"id": 3, "title": "Review the assignment rubric", "note": "Verify each submission link matches its portal item."}
        ]
      ].map((items) => items.map((item) => ({ ...item, done: false })));
