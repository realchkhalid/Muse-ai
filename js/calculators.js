/* Muscle Car Tools — shared calculator math.
   Pure functions, no DOM. Also loadable in Node for verification. */
(function (root) {
  "use strict";

  /* ---- Gear ratio / RPM / speed ----
     mph = (rpm x tire diameter in inches) / (trans gear x axle ratio x 336.13)
     336.13 = 63,360 inches per mile / (pi x 60 minutes per hour) */
  function speedFromRpm(rpm, tireDiaIn, transGear, axleRatio) {
    return (rpm * tireDiaIn) / (transGear * axleRatio * 336.13);
  }
  function rpmFromSpeed(mph, tireDiaIn, transGear, axleRatio) {
    return (mph * transGear * axleRatio * 336.13) / tireDiaIn;
  }

  /* ---- Tire size ----
     Metric size W/AR R rim, e.g. 275/60R15:
     sidewall = W x AR/100 (mm); diameter = rim + 2 x sidewall / 25.4 (inches) */
  function tireDiameterIn(widthMm, aspectPct, rimIn) {
    return rimIn + (2 * (widthMm * aspectPct / 100)) / 25.4;
  }
  function tireCircumferenceIn(diaIn) { return Math.PI * diaIn; }
  function revsPerMile(diaIn) { return 63360 / (Math.PI * diaIn); }
  /* Speedometer error when swapping old -> new diameter, in percent.
     Positive = car actually goes faster than the speedometer shows. */
  function speedoErrorPct(oldDiaIn, newDiaIn) {
    return (newDiaIn / oldDiaIn - 1) * 100;
  }

  /* ---- Engine displacement ----
     cu in = (pi/4) x bore^2 x stroke x cylinders (bore/stroke in inches)
     1 cu in = 16.387064 cc exactly (2.54^3) */
  var CC_PER_CUIN = 16.387064;
  function displacementCuIn(boreIn, strokeIn, cylinders) {
    return (Math.PI / 4) * boreIn * boreIn * strokeIn * cylinders;
  }
  function cuInToCc(ci) { return ci * CC_PER_CUIN; }
  function ccToCuIn(cc) { return cc / CC_PER_CUIN; }
  function cuInToLiters(ci) { return cuInToCc(ci) / 1000; }
  function litersToCuIn(l) { return ccToCuIn(l * 1000); }

  /* ---- Horsepower / quarter-mile (classic Hale formulas) ----
     HP from trap speed:  HP = weight x (mph / 234)^3
     HP from ET:          HP = weight / (ET / 5.825)^3
     ET from HP:          ET = 5.825 x (weight / HP)^(1/3)
     Trap speed from HP:  mph = 234 x (HP / weight)^(1/3)
     Weight = car + driver, in pounds. Estimates assume good traction. */
  function hpFromTrapSpeed(weightLb, mph) {
    return weightLb * Math.pow(mph / 234, 3);
  }
  function hpFromEt(weightLb, etSec) {
    return weightLb / Math.pow(etSec / 5.825, 3);
  }
  function etFromHp(weightLb, hp) {
    return 5.825 * Math.cbrt(weightLb / hp);
  }
  function trapSpeedFromHp(weightLb, hp) {
    return 234 * Math.cbrt(hp / weightLb);
  }

  var api = {
    speedFromRpm: speedFromRpm,
    rpmFromSpeed: rpmFromSpeed,
    tireDiameterIn: tireDiameterIn,
    tireCircumferenceIn: tireCircumferenceIn,
    revsPerMile: revsPerMile,
    speedoErrorPct: speedoErrorPct,
    displacementCuIn: displacementCuIn,
    cuInToCc: cuInToCc,
    ccToCuIn: ccToCuIn,
    cuInToLiters: cuInToLiters,
    litersToCuIn: litersToCuIn,
    hpFromTrapSpeed: hpFromTrapSpeed,
    hpFromEt: hpFromEt,
    etFromHp: etFromHp,
    trapSpeedFromHp: trapSpeedFromHp
  };

  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.MuscleCalc = api;
})(typeof window !== "undefined" ? window : globalThis);
