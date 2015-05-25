var exec = require('child_process').exec,
    watch = require('./watchn').watch;

var express = require('express'),
app = express(),
port = process.env.PORT || 4000;

app.use(express.static(__dirname + '/'));
app.listen(port);

exec('node snap/snap.js .', function (error, stdout, stderr) {
});

watch('.', /.+\.md/, function (path, curr, prev) {
    var split = path.split('/');
    var filename = split[split.length-1];
    var newFilename = filename.split('.')[0] + '.html';
    console.log('writing ' + newFilename);
    var comm = 'pandoc ' + path + ' --to html --from markdown+autolink_bare_uris+ascii_identifiers+tex_math_single_backslash-implicit_figures --output ' + newFilename + ' --smart --email-obfuscation none --section-divs --table-of-contents --toc-depth 3 --template "default.html" --variable "theme:united" --mathjax --variable "mathjax-url:https://cdn.mathjax.org/mathjax/latest/MathJax.js?config=TeX-AMS-MML_HTMLorMML" --no-highlight --variable "highlightjs=C:\\Users\\liam_000\\Documents\\R\\win-library\\3.1\\rmarkdown\\rmd\\h\\highlight"';
    exec(comm, function (error, stdout, stderr) {
        console.log(stdout);
    });
});
