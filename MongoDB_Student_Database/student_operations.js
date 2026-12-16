// MongoDB Student Database Practical
// Run commands in mongosh.

use college
db.createCollection("student")

// Insert five student records
db.student.insertMany([
  { Student_Id: 1, Name: "Aarav Patil", Address: "Pune", contact_no: "9876543210", subjects: ["Python", "DBMS", "Java"], percentage: 82 },
  { Student_Id: 2, Name: "Sneha Sharma", Address: "Mumbai", contact_no: "9876543211", subjects: ["Python", "MongoDB", "Statistics"], percentage: 68 },
  { Student_Id: 3, Name: "Rahul More", Address: "Nashik", contact_no: "9876543212", subjects: ["Java", "DBMS", "OS"], percentage: 75 },
  { Student_Id: 4, Name: "Priya Deshmukh", Address: "Nagpur", contact_no: "9876543213", subjects: ["Python", "Web Technology", "DBMS"], percentage: 91 },
  { Student_Id: 5, Name: "Vinit Shewale", Address: "Malegaon", contact_no: "9876543214", subjects: ["Python", "MongoDB", "Data Structures"], percentage: 72 }
])

// 1. Insert another document with hobbies
db.student.insertOne({
  Student_Id: 6, Name: "Ananya Joshi", Address: "Kolhapur",
  contact_no: "9876543215",
  subjects: ["Python", "DBMS", "Cloud Computing"],
  percentage: 79, hobbies: ["Reading", "Music", "Travel"]
})

// 2. Display all students
db.student.find().pretty()

// 3. Display students with percentage greater than 70
db.student.find({ percentage: { $gt: 70 } })

// 4. Update percentage for Student_Id 5
db.student.updateOne(
  { Student_Id: 5 },
  { $set: { percentage: 85 } }
)

// 5. Delete one student document
db.student.deleteOne({ Student_Id: 4 })

// 6. Modern equivalent of the old save() method
db.student.replaceOne(
  { Student_Id: 7 },
  {
    Student_Id: 7, Name: "Karan Shah", Address: "Thane",
    contact_no: "9876543216", subjects: ["MongoDB", "Python"],
    percentage: 80, hobbies: ["Cricket"]
  },
  { upsert: true }
)

// Verify final collection
db.student.find().pretty()

// Note: db.student.save({...}) is legacy syntax and is not
// supported in modern mongosh. See README.md for the old syntax.
