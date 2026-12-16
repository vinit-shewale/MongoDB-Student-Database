# MongoDB Student Database Practical

## Aim
Study MongoDB, install it, create a database and `student` collection, and perform insert, display, update, and delete operations.

## Installation on Windows 10/11
1. Download MongoDB Community Server (Windows MSI): https://www.mongodb.com/try/download/community
2. Run the installer and select **Complete**.
3. Keep **Install MongoD as a Service** enabled.
4. Install MongoDB Shell (`mongosh`) if needed: https://www.mongodb.com/try/download/shell
5. Open PowerShell or Command Prompt and run `mongosh`. A successful connection means the shell is ready.
6. MongoDB Compass is optional; the practical commands below use `mongosh`.

## Create database and collection
```javascript
use college
db.createCollection("student")
```
MongoDB creates the database when data is first stored.

## Insert five records
```javascript
db.student.insertMany([
  { Student_Id: 1, Name: "Aarav Patil", Address: "Pune", contact_no: "9876543210", subjects: ["Python", "DBMS", "Java"], percentage: 82 },
  { Student_Id: 2, Name: "Sneha Sharma", Address: "Mumbai", contact_no: "9876543211", subjects: ["Python", "MongoDB", "Statistics"], percentage: 68 },
  { Student_Id: 3, Name: "Rahul More", Address: "Nashik", contact_no: "9876543212", subjects: ["Java", "DBMS", "OS"], percentage: 75 },
  { Student_Id: 4, Name: "Priya Deshmukh", Address: "Nagpur", contact_no: "9876543213", subjects: ["Python", "Web Technology", "DBMS"], percentage: 91 },
  { Student_Id: 5, Name: "Vinit Shewale", Address: "Malegaon", contact_no: "9876543214", subjects: ["Python", "MongoDB", "Data Structures"], percentage: 72 }
])
```

## 1. Insert one more document with additional field `hobbies`
```javascript
db.student.insertOne({
  Student_Id: 6,
  Name: "Ananya Joshi",
  Address: "Kolhapur",
  contact_no: "9876543215",
  subjects: ["Python", "DBMS", "Cloud Computing"],
  percentage: 79,
  hobbies: ["Reading", "Music", "Travel"]
})
```

## 2. Display information of all students
```javascript
db.student.find().pretty()
```

## 3. Display students who secured more than 70 percentage
```javascript
db.student.find({ percentage: { $gt: 70 } })
```

## 4. Update percentage of student whose `Student_Id` is 5
```javascript
db.student.updateOne(
  { Student_Id: 5 },
  { $set: { percentage: 85 } }
)
```
Verify:
```javascript
db.student.findOne({ Student_Id: 5 })
```

## 5. Delete one student's document
Example: delete the document of student with `Student_Id` 4.
```javascript
db.student.deleteOne({ Student_Id: 4 })
```

## 6. Demonstrate `save()` method
The old MongoDB shell had `db.collection.save()`. It is deprecated/removed in modern `mongosh`. Use `replaceOne()` with `upsert: true` for the equivalent insert-or-replace behavior:

```javascript
db.student.replaceOne(
  { Student_Id: 7 },
  {
    Student_Id: 7,
    Name: "Karan Shah",
    Address: "Thane",
    contact_no: "9876543216",
    subjects: ["MongoDB", "Python"],
    percentage: 80,
    hobbies: ["Cricket"]
  },
  { upsert: true }
)
```
If a document with `Student_Id: 7` exists, it is replaced; otherwise, a new document is inserted.

Legacy syntax for reference only (older shell versions):
```javascript
db.student.save({
  Student_Id: 7,
  Name: "Karan Shah",
  Address: "Thane",
  contact_no: "9876543216",
  subjects: ["MongoDB", "Python"],
  percentage: 80,
  hobbies: ["Cricket"]
})
```

## Verify final collection
```javascript
db.student.find().pretty()
```

## Concepts covered
Database and collection creation, documents, `insertMany()`, `insertOne()`, `find()`, `$gt`, `updateOne()`, `$set`, `deleteOne()`, and `replaceOne()` with `upsert`.

*All sample student details and contact numbers are fictional.*
