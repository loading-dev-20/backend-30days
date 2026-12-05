// 1. VARIABLES FOR STRINGS
let serviceName = "PaymentGateway";
let environment = "production";
let apiVersion = "v2";
console.log(serviceName, environment, apiVersion);

// 2. VARIABLES FOR NUMBERS
let serverPort = 8080;
let maxRequestsPerMin = 100;
let baseTimeoutMs = 3000;
console.log(serverPort, maxRequestsPerMin, baseTimeoutMs);

// 3. VARIABLE NAMES: LEGAL AND ILLEGAL
let firstServer = "us-east-1";   // Fixed: cannot start with a number
let userId = 4092;               // Fixed: hyphens (-) are illegal
let serverStatus = "active";     // Fixed: `var` is a reserved keyword
let apiKey = "sk_live_9981";     // Fixed: spaces are illegal
let total$Amount = 250;          // LEGAL: `$` and `_` are allowed in JS names

// 4. MATH EXPRESSIONS: FAMILIAR OPERATORS
let itemPrice = 45;
let itemQuantity = 4;
let shippingFee = 12;
let discountAmount = 20;

let subtotal = itemPrice * itemQuantity;
let finalTotal = subtotal + shippingFee - discountAmount;
let averageLatencyMs = 1250 / 5;
console.log(finalTotal);         // 172
console.log(averageLatencyMs);   // 250

// 5. MATH EXPRESSIONS: UNFAMILIAR OPERATORS
let activeConnections = 14;
let retriesRemaining = 3;
let incomingRequestId = 27;
let totalServers = 4;

activeConnections++;
retriesRemaining--;
let assignedServerIndex = incomingRequestId % totalServers;
console.log(activeConnections, retriesRemaining, assignedServerIndex); // 15 2 3

// 6. MATH EXPRESSIONS: ELIMINATING AMBIGUITY
let totalJobs = 100;
let failedJobs = 20;
let costPerJob = 5;

let computeBill = (totalJobs - failedJobs) * costPerJob;
console.log(computeBill);        // 400

// 7. CONCATENATING TEXT STRINGS
let protocol = "https";
let domain = "api.devshop.io";
let endpoint = "orders";
let statusCode = 201;

let fullUrl = protocol + "://" + domain + "/" + endpoint;
let logMessage = "[STATUS " + statusCode + "] Request sent to " + fullUrl;
console.log(fullUrl);
console.log(logMessage);

// 8. PROMPTS
let adminUser = prompt("Enter admin username:");
let enteredApiKey = prompt("Enter API key:");
console.log("Authenticating user: " + adminUser);

// 9. IF STATEMENTS
let validApiKey = "BACKEND_2026";
let currentRequests = 105;
let rateLimit = 100;

if (enteredApiKey === validApiKey) {
    console.log("200 OK: Access granted to " + adminUser);
}

if (enteredApiKey !== validApiKey) {
    console.log("401 Unauthorized: Invalid API key.");
}

if (currentRequests > rateLimit) {
    console.log("429 Too Many Requests: Rate limit exceeded by " + (currentRequests - rateLimit));
}
