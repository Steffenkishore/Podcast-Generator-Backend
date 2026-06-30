"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const accessData_controller_1 = require("../controllers/accessData.controller");
const route = (0, express_1.Router)();
route.post("/send", accessData_controller_1.accessData);
exports.default = route;
