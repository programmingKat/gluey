const passport = require("passport");
const validator = require("validator");
const bcrypt = require("bcrypt")
const User = require("../models/User");
const Child = require("../models/Child")
exports.getLogin = (req, res) => {
  //if user is already logged in
  if (req.user) {
    //console.log(req.user)
    return res.redirect("/home");
  }
  res.render("login", {
    title: "Login",
  });
};

exports.postLogin = (req, res, next) => {
  const validationErrors = [];
  if (!validator.isEmail(req.body.email))
    validationErrors.push({ msg: "Please enter a valid email address." });
  if (validator.isEmpty(req.body.password))
    validationErrors.push({ msg: "Password cannot be blank." });
  if (validationErrors.length) {
    req.flash("errors", validationErrors);
    return res.redirect("/login");
  }
  req.body.email = validator.normalizeEmail(req.body.email, {
    gmail_remove_dots: false,
  });

  passport.authenticate("local", (err, user, info) => {
    if (err) {
      return next(err);
    }
    if (!user) {
      req.flash("errors", info);
      return res.redirect("/login");
    }
    req.logIn(user, (err) => {
      if (err) {
        return next(err);
      }
      req.flash("success", { msg: "Success! You are logged in." });
      res.redirect(req.session.returnTo || "/home");
    });
  })(req, res, next);
};

exports.logout = (req, res) => {
  req.logout(() => {
    console.log('User has logged out.')
  })
  req.session.destroy((err) => {
    if (err)
      console.log("Error : Failed to destroy the session during logout.", err);
    req.user = null;
    res.redirect("/");
  });
};

exports.getSignup = (req, res) => {
  if (req.user) {
    return res.redirect("/home");
  }
  res.render("signup", {
    title: "Create Account"
  });
};

exports.postSignup = (req, res, next) => {
  const validationErrors = [];
  if (!validator.isEmail(req.body.email))
    validationErrors.push({ msg: "Please enter a valid email address." });
  if (!validator.isLength(req.body.password, { min: 8 }))
    validationErrors.push({
      msg: "Password must be at least 8 characters long",
    });
  if (req.body.password !== req.body.confirmPassword)
    validationErrors.push({ msg: "Passwords do not match" });

  if (!/^\d{4}$/.test(req.body.pin))
    validationErrors.push({ msg: "PIN must be exactly 4 digits." });

  if (validationErrors.length) {
    req.flash("errors", validationErrors);
    return res.redirect("../signup");
  }
  req.body.email = validator.normalizeEmail(req.body.email, {
    gmail_remove_dots: false,
  });

  const user = new User({
    firstName: req.body.firstName,
    lastName: req.body.lastName,
    email: req.body.email,
    password: req.body.password,
    pin: req.body.pin,
    role: req.body.role
  });

  User.findOne(
    { email: req.body.email },
    (err, existingUser) => {
      if (err) {
        return next(err);
      }
      if (existingUser) {
        req.flash("errors", {
          msg: "Account with that email address already exists.",
        });
        return res.redirect("../signup");
      }
      user.save((err) => {
        if (err) {
          return next(err);
        }
        req.logIn(user, (err) => {
          if (err) {
            return next(err);
          }
          res.redirect("/home");
        });
      });
    }
  );
};

exports.getPin = (req, res) => {
  res.render("pin", { error: null });
};
exports.postPin = async (req, res, next) => {
  try {
    if (await bcrypt.compare(req.body.pin, req.user.pin)) {
      return res.redirect("/home")
    } else {
      res.render("pin", { error: "Wrong Pin" });
    }
  } catch (error) {
    next(error)
  }


};
exports.postRegisterChild = (req, res, next) => {

  const child = new Child({
    nickname: req.body.nickname,
    birthDate: req.body.birthDate,
    height: req.body.height,
    weight: req.body.weight,
    diagnosisDate: req.body.diagnosisDate,
    insulinTherapy: req.body.insulinTherapy,
    pills: req.body.pills,
    glucoseUnits: req.body.glucoseUnits,
    parent: req.body.parent,
  });

  child.save((err) => {
    if (err) {
      return next(err);
    }
  })
  req.user.children.push(child)
  req.user.save((err) => {
    if (err) {
      return next(err);
    }
  })
  res.redirect("/home");
};

