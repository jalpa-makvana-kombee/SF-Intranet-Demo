'use strict';

const build = require('@microsoft/sp-build-web');
const gulp = require('gulp');
const postcss = require('gulp-postcss');
const tailwindcss = require('tailwindcss');

build.addSuppression(`Warning - [sass] The local CSS class 'ms-Grid' is not camelCase and will not be type-safe.`);

// Custom task to process Tailwind CSS
const tailwindTask = build.subTask('tailwind', function (gulp, buildOptions, done) {
  return gulp.src('src/webparts/sfDemo/styles/tailwind.css')
    .pipe(postcss([
      tailwindcss('./tailwind.config.js'),
      require('autoprefixer'),
    ]))
    .pipe(gulp.dest('src/webparts/sfDemo/styles/dist'));
});

build.rig.addPreBuildTask(tailwindTask);

var getTasks = build.rig.getTasks;
build.rig.getTasks = function () {
  var result = getTasks.call(build.rig);

  result.set('serve', result.get('serve-deprecated'));

  return result;
};

build.initialize(require('gulp'));
