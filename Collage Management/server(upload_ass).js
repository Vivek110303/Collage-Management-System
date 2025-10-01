const express = require('express');
const mongoose = require('mongoose');
const multer = require('multer');
const path = require('path');
const app = express();

mongoose.connect('mongodb://localhost:27017/assignments', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

const AssignmentSchema = new mongoose.Schema({
  studentName: String,
  fileName: String,
  uploadedAt: { type: Date, default: Date.now }
});
const Assignment = mongoose.model('Assignment', AssignmentSchema);

app.use(express.static('public'));
app.use('/uploads', express.static('uploads'));

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});
const upload = multer({ storage });

app.post('/upload', upload.single('pdfFile'), async (req, res) => {
  const { studentName } = req.body;
  const fileName = req.file.filename;
  await Assignment.create({ studentName, fileName });
  res.json({ message: 'Assignment uploaded successfully!' });
});

app.get('/assignments', async (req, res) => {
  const assignments = await Assignment.find().sort({ uploadedAt: -1 });
  res.json(assignments);
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));
