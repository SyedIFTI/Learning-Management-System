const passport = require('passport')
require('./stratgies/passport-google-login')(passport)
require('./stratgies/passport-jwt')(passport)
