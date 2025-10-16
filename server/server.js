const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const converter = require('./converter/converter');

const app = express();
const port = 3000;

const upload = multer({ dest: 'uploads/' });



// conversion of doc to html
app.post('/convertedhtml', upload.single('file'), (req, res) => {
    const uploadedFile = req.file;

    if (!uploadedFile) {
        return res.status(400).send('No file uploaded');
    }

    const outputDir = './output/api/';
    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }

    const fileName = path.parse(uploadedFile.originalname).name + '.html';  //adding html extension
    const outputPath = path.join(outputDir, fileName);

    converter.convertWord(uploadedFile.path, outputPath);

    setTimeout(() => {
        converter.cmsify(outputPath);

        setTimeout(() => {
            if (fs.existsSync(outputPath)) {
                res.sendFile(path.resolve(outputPath));
            } else {
                res.status(500).send('Conversion or CMSify failed');
            }
        }, 1000);
    }, 1000);
});




app.listen(port, () => {
    console.log(`🚀 API Server running at http://localhost:${port}`);
});