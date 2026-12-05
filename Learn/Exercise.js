// =========================================================
// 1. VARIABLES FOR STRINGS
// =========================================================
// TODO: Create three string variables:
// - serviceName set to "PaymentGateway"
// - environment set to "production"
// - apiVersion set to "v2"
// Log all three to the console.



// =========================================================
// 2. VARIABLES FOR NUMBERS
// =========================================================
// TODO: Create three number variables:
// - serverPort set to 8080
// - maxRequestsPerMin set to 100
// - baseTimeoutMs set to 3000
// Log all three to the console.



// =========================================================
// 3. VARIABLE NAMES: LEGAL AND ILLEGAL
// =========================================================
// The junior dev before you wrote broken variable names below.
// TODO: Uncomment the lines and fix every ILLEGAL variable name
// using valid camelCase (or valid JS naming rules).

// let 1stServer = "us-east-1";
// let user-id = 4092;
// let var = "active";
// let api key = "sk_live_9981";
// let total$Amount = 250; // Check: Is this legal or illegal?



// =========================================================
// 4. MATH EXPRESSIONS: FAMILIAR OPERATORS (+, -, *, /)
// =========================================================
// Scenario: Calculate an e-commerce API order and average latency.
let itemPrice = 45;
let itemQuantity = 4;
let shippingFee = 12;
let discountAmount = 20;

// TODO:
// 1. Calculate `subtotal` (itemPrice * itemQuantity)
// 2. Calculate `finalTotal` (subtotal + shippingFee - discountAmount)
// 3. Calculate `averageLatencyMs` if 5 requests took 1250 ms total.
// Log finalTotal (Expected: 172) and averageLatencyMs (Expected: 250).



// =========================================================
// 5. MATH EXPRESSIONS: UNFAMILIAR OPERATORS (%, ++, --)
// =========================================================
// Scenario: Track active server connections, retries, and load balancing.
let activeConnections = 14;
let retriesRemaining = 3;
let incomingRequestId = 27;
let totalServers = 4;

// TODO:
// 1. A new client connects: increment `activeConnections` by 1 using ++.
// 2. A database call fails: decrement `retriesRemaining` by 1 using --.
// 3. Assign the request to a server using modulo (%):
//    `assignedServerIndex = incomingRequestId % totalServers`
// Log all three values (Expected: 15, 2, 3).



// =========================================================
// 6. MATH EXPRESSIONS: ELIMINATING AMBIGUITY
// =========================================================
// Scenario: Calculate cloud compute cost for successful jobs only.
// Bug: Without parentheses, multiplication runs before subtraction!
let totalJobs = 100;
let failedJobs = 20;
let costPerJob = 5;

// TODO: Fix the expression below using parentheses so `failedJobs`
// is subtracted BEFORE multiplying by `costPerJob`.
let computeBill = totalJobs - failedJobs * costPerJob; // Currently outputs 0 (WRONG!)

// Log computeBill (Expected: 400).



// =========================================================
// 7. CONCATENATING TEXT STRINGS
// =========================================================
// Scenario: Build an endpoint URL and a server log line using `+`.
let protocol = "https";
let domain = "api.devshop.io";
let endpoint = "orders";
let statusCode = 201;

// TODO:
// 1. Concatenate `fullUrl` to produce: "https://api.devshop.io/orders"
// 2. Concatenate `logMessage` to produce: "[STATUS 201] Request sent to https://api.devshop.io/orders"
// Log both strings.



// =========================================================
// 8. PROMPTS
// =========================================================
// Scenario: Ask an admin to enter their username and API key.
// TODO:
// 1. Prompt for `adminUser` with message: "Enter admin username:"
// 2. Prompt for `enteredApiKey` with message: "Enter API key:"
// 3. Log: "Authenticating user: <adminUser>"



// =========================================================
// 9. IF STATEMENTS (MINI-CAPSTONE)
// =========================================================
// Scenario: Authorize the admin and check server rate limits.
let validApiKey = "BACKEND_2026";
let currentRequests = 105;
let rateLimit = 100;

// TODO:
// 1. Write an `if` statement: if `enteredApiKey === validApiKey`,
//    log "200 OK: Access granted to " + adminUser
// 2. Write a second `if` statement: if `enteredApiKey !== validApiKey`,
//    log "401 Unauthorized: Invalid API key."
// 3. Write a third `if` statement: if `currentRequests > rateLimit`,
//    log "429 Too Many Requests: Rate limit exceeded by " + (currentRequests - rateLimit)
