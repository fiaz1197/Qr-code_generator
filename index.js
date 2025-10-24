import inquirer from 'inquirer';
import fs from 'fs';
import qr from 'qr-image';

inquirer
  .prompt([{
message:"Enter URL ",
name:"URL"
  }
    
  ])
  .then((answers) => {
    const url =answers.URL;
    
var qr_svg = qr.image(url);
qr_svg.pipe(fs.createWriteStream('i_love_qr.png'));
    // Use user feedback for... whatever!!
  })
  .catch((error) => {
    if (error.isTtyError) {
      // Prompt couldn't be rendered in the current environment
    } else {
      // Something else went wrong
    }
  });