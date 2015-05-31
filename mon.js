var exec = require('child_process').exec,
    watch = require('./watchn').watch;

var express = require('express'),
app = express(),
port = process.env.PORT || 4000;

app.use(express.static(__dirname + '/'));
app.listen(port);

exec('node snap/snap.js .', function (error, stdout, stderr) {
});

var watchr = require('watchr');

// Watch a directory or file
console.log('Watch our paths');
watchr.watch({
    path: './',
    listeners: {
        log: function(logLevel){
            //console.log('a log message occured:', arguments);
        },
        error: function(err){
            console.log('an error occured:', err);
        },
        watching: function(err,watcherInstance,isWatching){
            if (err) {
                console.log("watching the path " + watcherInstance.path + " failed with error", err);
            } else {
                //console.log("watching the path " + watcherInstance.path + " completed");
            }
        },
        change: function(changeType,filePath,fileCurrentStat,filePreviousStat){
            if (!(/.+\.md$/.test(filePath))) return;
            var split = filePath.split('/');
            var filename = split[split.length-1];
            var newFilename = filename.split('.')[0] + '.html';
            console.log('writing ' + newFilename);
            var comm = 'pandoc ' + filename + ' --to html --latexmathml -s -o ' + newFilename + ' --css="css\\doc.css" --toc --include-in-header="css\\doc.js"';
            exec(comm, function (error, stdout, stderr) {
                console.log(stdout);
            });
        }
    },
    next: function(err,watchers){
        if (err) {
            return console.log("watching everything failed with error", err);
        } else {
            console.log('watching everything completed', watchers);
        }

        // Close watchers after 60 seconds
        setTimeout(function(){
            var i;
            console.log('Stop watching our paths');
            for ( i=0;  i<watchers.length; i++ ) {
                watchers[i].close();
            }
        },60*1000);
    }
});

// watch('.', /.+\.md/, function (path, curr, prev) {
//     var split = path.split('/');
//     var filename = split[split.length-1];
//     var newFilename = filename.split('.')[0] + '.html';
//     console.log('writing ' + newFilename);
//     var comm = 'pandoc Matrices.md --to html --latexmathml -s -o Matrices.html --css="css\\doc.css" --toc --include-in-header="css\\doc.js"';
//     //var comm = 'pandoc ' + path + ' --to html --from markdown+autolink_bare_uris+ascii_identifiers+tex_math_single_backslash-implicit_figures --output ' + newFilename + ' --smart --mathml  --email-obfuscation none --section-divs --table-of-contents --toc-depth 3 --template "default.html" --variable "theme:united" --variable "mathjax-url:https://cdn.mathjax.org/mathjax/latest/MathJax.js?config=TeX-AMS-MML_HTMLorMML" --no-highlight --variable "highlightjs=C:\\Users\\liam_000\\Documents\\R\\win-library\\3.1\\rmarkdown\\rmd\\h\\highlight"';
//     exec(comm, function (error, stdout, stderr) {
//         console.log(stdout);
//     });
// });
