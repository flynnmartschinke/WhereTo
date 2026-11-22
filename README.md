im not sure if you are able to access the three.js stuff i used for this assignment 

But if it doesnt show up here are some stuff i used to get three.js going 

You might need to use npm/node.js. 

this is how you install node.js 
downloads node.js using this link https://nodejs.org/en

check the version of each in hte terminal 

node -v 
npm -v
then chuvck in this in the terminal 

and then you can install three.js in the termianl 
npm install three



The index.html has a cdn to access three.js and then IMPORT statements in my js are like this 

import * as THREE from "three";
import { OrbitControls } from 'jsm/controls/OrbitControls.js';
import getStarfield from "./getStarfield.js";
import { getFresnelMat } from "./getFresnelMat.js";

it should work from the cdn/js alone but if it doesnt, install node.js 
