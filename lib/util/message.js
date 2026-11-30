'use strict';

const semver = require('semver');
const eslintPkg = require('eslint/package.json');

const supportsMessageId = semver.satisfies(eslintPkg.version, '>= 4.15');

module.exports = function getMessageData(messageId, message) {
  return messageId && supportsMessageId ? { messageId } : { message };
};
