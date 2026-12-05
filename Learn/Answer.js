// Exercise Finish 10 chapter
// 1. VARIABLES FOR STRINGS
let serviceName = "PaymentGetway"
let environment = "production"
let apiVersion = "v2"
console.log(serviceName, environment, apiVersion);

// 2. VARIABLES FOR NUMBERS
let serverPort = 8080;
let maxRequestsPerMin = 100;
let baseTimeoutMs = 3000;
console.log(serverPort, maxRequestsPerMin, baseTimeoutMs);

// 3. VARIABLE NAMES: LEGAL AND ILLEGAL
let firstServer = "us-east-1";
let userId = 4092;
let serverStatus = "active";
let apikey = "sk_live_9981";
let total$Amount = 250;

// 4. MATH EXPRESSIONS: FAMILIAR OPERATORS (+, -, *, /)
let itemPrice = 45;
let itemQuantity = 4;
let shippingFee = 12;
let discountAmount = 20;

var subtotal = (itemPrice * itemQuantity);
console.log("Subtotal price is :", subtotal);
var finalTotal = (subtotal + shippingFee - discountAmount);
console.log("TotalFinal price is :", finalTotal);
var averageLatencyMs = 1250 / 5;
console.log("AverageLatencyMs = ", averageLatencyMs);
console.log("TotalFinal price is :", finalTotal);

// 5. MATH EXPRESSIONS: UNFAMILIAR OPERATORS (%, ++, --)
let activeConnections = 14;
let retriesRemaining = 3;
let incomingRequestId = 27;
let totalServers = 4;

activeConnections++;
retriesRemaining--;
assignedServerIndex = incomingRequestId % totalServers;
console.log(activeConnections, retriesRemaining, assignedServerIndex)
// 6. MATH EXPRESSIONS: ELIMINATING AMBIGUITY
let totalJobs = 100;
let failedJobs = 20;
let costPerJob = 5;

let computeBill = (totalJobs - failedJobs) * costPerJob;
console.log(computeBill);

// 7. CONCATENATING TEXT STRINGS
const protocol = "https";
const domain = "api.devop.io";
const endpoint = "orders";
const statusCode = "201";

// Todo:
let fullUrl = protocol + "://" + domain + "/" + endpoint;
let logMessage = "[STATUS " + statusCode + "] Request sent to " + fullUrl;
console.log(fullUrl);
console.log(logMessage);


