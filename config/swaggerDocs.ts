// ─── Swagger Route Documentation ───
// This file contains JSDoc annotations for all API routes

/**
 * @swagger
 * tags:
 *   - name: Auth
 *     description: Authentication & profile management
 *   - name: Users
 *     description: Staff/user management (owner/admin only)
 *   - name: Customers
 *     description: Customer CRUD operations
 *   - name: Vehicles
 *     description: Vehicle CRUD operations
 *   - name: Job Cards
 *     description: Job card lifecycle management
 *   - name: Invoices
 *     description: Invoice generation & payment tracking
 *   - name: Inventory
 *     description: Parts & stock management
 *   - name: Garage
 *     description: Garage settings & info
 *   - name: Reminders
 *     description: Service reminder management
 *   - name: Dashboard
 *     description: Dashboard statistics
 *   - name: Public
 *     description: Public endpoints (no auth required)
 *   - name: Meta
 *     description: Static reference data (no auth required)
 *   - name: MyGarage
 *     description: MyGarage app cloud sync (separate Google sign-in, not GaragePulse accounts)
 *   - name: Admin
 *     description: Platform super-admin console — cross-tenant, separate auth
 *   - name: Health
 *     description: System health check
 */

// ════════════════════════════════════════
// AUTH ROUTES
// ════════════════════════════════════════

/**
 * @swagger
 * /auth/register:
 *   post:
 *     tags: [Auth]
 *     summary: Register a new garage owner & create garage
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RegisterRequest'
 *     responses:
 *       201:
 *         description: Registration successful
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AuthResponse'
 *       400:
 *         description: Validation error
 */

/**
 * @swagger
 * /auth/login:
 *   post:
 *     tags: [Auth]
 *     summary: Login with email & password
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoginRequest'
 *     responses:
 *       200:
 *         description: Login successful
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AuthResponse'
 *       401:
 *         description: Invalid credentials
 */

/**
 * @swagger
 * /auth/me:
 *   get:
 *     tags: [Auth]
 *     summary: Get current logged-in user profile
 *     responses:
 *       200:
 *         description: User profile
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/User'
 */

/**
 * @swagger
 * /auth/profile:
 *   put:
 *     tags: [Auth]
 *     summary: Update own profile (name, phone)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateProfileRequest'
 *     responses:
 *       200:
 *         description: Profile updated
 */

/**
 * @swagger
 * /auth/updatepassword:
 *   put:
 *     tags: [Auth]
 *     summary: Change password
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ChangePasswordRequest'
 *     responses:
 *       200:
 *         description: Password changed
 *       400:
 *         description: Current password incorrect
 */

// ════════════════════════════════════════
// USERS (STAFF) ROUTES
// ════════════════════════════════════════

/**
 * @swagger
 * /users:
 *   get:
 *     tags: [Users]
 *     summary: List all staff members
 *     description: Roles allowed — owner, admin, service_advisor, receptionist
 *     responses:
 *       200:
 *         description: Staff list
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/User'
 *   post:
 *     tags: [Users]
 *     summary: Create a new staff member
 *     description: Roles allowed — owner, admin
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateUserRequest'
 *     responses:
 *       201:
 *         description: User created
 */

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     tags: [Users]
 *     summary: Get a staff member by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: User details
 *   put:
 *     tags: [Users]
 *     summary: Update a staff member
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateUserRequest'
 *     responses:
 *       200:
 *         description: User updated
 *   delete:
 *     tags: [Users]
 *     summary: Delete a staff member (owner only)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: User deleted
 */

// ════════════════════════════════════════
// CUSTOMER ROUTES
// ════════════════════════════════════════

/**
 * @swagger
 * /customers:
 *   get:
 *     tags: [Customers]
 *     summary: List all customers
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search by name or phone
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Customer list
 *   post:
 *     tags: [Customers]
 *     summary: Create a customer
 *     description: Roles — owner, admin, service_advisor, receptionist
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateCustomerRequest'
 *     responses:
 *       201:
 *         description: Customer created
 */

/**
 * @swagger
 * /customers/export:
 *   get:
 *     tags: [Customers]
 *     summary: Export every customer of the active garage as an Excel file
 *     description: Roles — owner, admin. Ignores search and paging; one row per record.
 *     responses:
 *       200:
 *         description: .xlsx file
 *         content:
 *           application/vnd.openxmlformats-officedocument.spreadsheetml.sheet:
 *             schema:
 *               type: string
 *               format: binary
 *       403:
 *         description: Role not allowed to export
 */

/**
 * @swagger
 * /customers/{id}:
 *   get:
 *     tags: [Customers]
 *     summary: Get customer by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Customer details
 *   put:
 *     tags: [Customers]
 *     summary: Update customer
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateCustomerRequest'
 *     responses:
 *       200:
 *         description: Customer updated
 *   delete:
 *     tags: [Customers]
 *     summary: Delete customer (owner/admin only)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Customer deleted
 */

// ════════════════════════════════════════
// VEHICLE ROUTES
// ════════════════════════════════════════

/**
 * @swagger
 * /vehicles:
 *   get:
 *     tags: [Vehicles]
 *     summary: List all vehicles
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *       - in: query
 *         name: customer
 *         schema:
 *           type: string
 *         description: Filter by customer ID
 *     responses:
 *       200:
 *         description: Vehicle list
 *   post:
 *     tags: [Vehicles]
 *     summary: Create a vehicle
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateVehicleRequest'
 *     responses:
 *       201:
 *         description: Vehicle created
 */

/**
 * @swagger
 * /vehicles/export:
 *   get:
 *     tags: [Vehicles]
 *     summary: Export every vehicle of the active garage as an Excel file
 *     description: Roles — owner, admin. Ignores search and paging; one row per record.
 *     responses:
 *       200:
 *         description: .xlsx file
 *         content:
 *           application/vnd.openxmlformats-officedocument.spreadsheetml.sheet:
 *             schema:
 *               type: string
 *               format: binary
 *       403:
 *         description: Role not allowed to export
 */

/**
 * @swagger
 * /vehicles/{id}:
 *   get:
 *     tags: [Vehicles]
 *     summary: Get vehicle by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Vehicle details
 *   put:
 *     tags: [Vehicles]
 *     summary: Update vehicle
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateVehicleRequest'
 *     responses:
 *       200:
 *         description: Vehicle updated
 *   delete:
 *     tags: [Vehicles]
 *     summary: Delete vehicle (owner/admin only)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Vehicle deleted
 */

// ════════════════════════════════════════
// JOB CARD ROUTES
// ════════════════════════════════════════

/**
 * @swagger
 * /jobcards:
 *   get:
 *     tags: [Job Cards]
 *     summary: List all job cards (paginated, filterable)
 *     parameters:
 *       - in: query
 *         name: status
 *         description: >-
 *           One status, or several comma-separated (`new,approved`) to match any of them.
 *           Values are new, estimation_sent, approved, in_progress, quality_check,
 *           ready_for_pickup, delivered, cancelled; an unknown value is a 400.
 *         schema:
 *           type: string
 *           example: new,approved
 *       - in: query
 *         name: mechanicId
 *         schema:
 *           type: string
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Paginated job card list
 *   post:
 *     tags: [Job Cards]
 *     summary: Create a new job card
 *     description: Roles — owner, admin, service_advisor
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateJobCardRequest'
 *     responses:
 *       201:
 *         description: Job card created
 *       400:
 *         description: >-
 *           Validation failed, odometerAtIntake is lower than the vehicle's last
 *           visit that was not cancelled (readings of 0 are ignored), or an
 *           assignee is not staff of this garage with a fitting role
 *       409:
 *         description: The vehicle already has an open job card
 */

/**
 * @swagger
 * /jobcards/{id}:
 *   get:
 *     tags: [Job Cards]
 *     summary: Get job card details
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Full job card with populated references
 *   put:
 *     tags: [Job Cards]
 *     summary: Update job card (status, fields, etc.)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [new, estimation_sent, approved, in_progress, quality_check, ready_for_pickup, delivered, cancelled]
 *               assignedMechanic:
 *                 type: string
 *               internalNotes:
 *                 type: string
 *               statusNotes:
 *                 type: string
 *               odometerAtIntake:
 *                 type: number
 *                 description: >-
 *                   Correcting a recorded reading. Owner/admin only, no lower bound,
 *                   and odometerRemarks is required. Sending the unchanged value is a no-op.
 *               odometerRemarks:
 *                 type: string
 *                 description: Why the reading changed. Recorded on the status timeline.
 *     responses:
 *       200:
 *         description: Job card updated
 *       400:
 *         description: >-
 *           Validation failed, the odometer changed without odometerRemarks, or
 *           assignedMechanic/assignedAdvisor is not staff of this garage with a
 *           fitting role (mechanic; owner/admin/service_advisor). Assignment
 *           changes are recorded on the status timeline.
 *       403:
 *         description: >-
 *           A role other than owner/admin tried to change the odometer reading,
 *           or staff (service_advisor, mechanic, receptionist) set status
 *           'cancelled'. Staff must raise a change request instead
 *           (POST /change-requests).
 *   delete:
 *     tags: [Job Cards]
 *     summary: Delete job card (owner/admin only)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Job card deleted
 */

/**
 * @swagger
 * /jobcards/{id}/estimation:
 *   put:
 *     tags: [Job Cards]
 *     summary: Update estimation (parts, labor, discount)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateEstimationRequest'
 *     responses:
 *       200:
 *         description: Estimation updated with calculated totals. A save that changes the line items, discount or tax rate adds a status timeline entry.
 */

/**
 * @swagger
 * /jobcards/{id}/approve:
 *   put:
 *     tags: [Job Cards]
 *     summary: Approve estimation internally
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Estimation approved
 */

/**
 * @swagger
 * /jobcards/{id}/estimation/download:
 *   get:
 *     tags: [Job Cards]
 *     summary: Download estimation as PDF
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: PDF file
 *         content:
 *           application/pdf:
 *             schema:
 *               type: string
 *               format: binary
 */

// ════════════════════════════════════════
// INVOICE ROUTES
// ════════════════════════════════════════

/**
 * @swagger
 * /invoices:
 *   get:
 *     tags: [Invoices]
 *     summary: List all invoices
 *     parameters:
 *       - in: query
 *         name: paymentStatus
 *         schema:
 *           type: string
 *           enum: [unpaid, partial, paid]
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Invoice list
 *   post:
 *     tags: [Invoices]
 *     summary: Create invoice from job card
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateInvoiceRequest'
 *     responses:
 *       201:
 *         description: Invoice created
 *       400:
 *         description: The job card is cancelled
 *       403:
 *         description: Role not allowed, or the daily invoice limit is reached
 *       404:
 *         description: Job card not found in this garage
 *       409:
 *         description: The job card already has an invoice; the message names it
 */

/**
 * @swagger
 * /invoices/{id}:
 *   get:
 *     tags: [Invoices]
 *     summary: Get invoice by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Invoice details
 *   delete:
 *     tags: [Invoices]
 *     summary: Delete invoice (owner/admin only)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Invoice deleted
 *       404:
 *         description: Invoice not found in this garage, or already cancelled
 */

/**
 * @swagger
 * /invoices/{id}/payment:
 *   put:
 *     tags: [Invoices]
 *     summary: Update payment status
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdatePaymentRequest'
 *     responses:
 *       200:
 *         description: Payment updated
 */

/**
 * @swagger
 * /invoices/{id}/pdf:
 *   get:
 *     tags: [Invoices]
 *     summary: Download invoice as PDF
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: PDF file
 *         content:
 *           application/pdf:
 *             schema:
 *               type: string
 *               format: binary
 */

// ════════════════════════════════════════
// INVENTORY ROUTES
// ════════════════════════════════════════

/**
 * @swagger
 * /inventory:
 *   get:
 *     tags: [Inventory]
 *     summary: List all inventory items
 *     parameters:
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Inventory list
 *   post:
 *     tags: [Inventory]
 *     summary: Add new inventory item
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateInventoryRequest'
 *     responses:
 *       201:
 *         description: Item created
 */

/**
 * @swagger
 * /inventory/alerts:
 *   get:
 *     tags: [Inventory]
 *     summary: Get low stock alerts
 *     responses:
 *       200:
 *         description: Items below threshold
 */

/**
 * @swagger
 * /inventory/{id}:
 *   get:
 *     tags: [Inventory]
 *     summary: Get inventory item by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Item details
 *   put:
 *     tags: [Inventory]
 *     summary: Update inventory item
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateInventoryRequest'
 *     responses:
 *       200:
 *         description: Item updated
 *   delete:
 *     tags: [Inventory]
 *     summary: Delete inventory item (owner/admin only)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Item deleted
 */

/**
 * @swagger
 * /inventory/{id}/stock:
 *   put:
 *     tags: [Inventory]
 *     summary: Adjust stock quantity
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AdjustStockRequest'
 *     responses:
 *       200:
 *         description: Stock adjusted
 */

// ════════════════════════════════════════
// GARAGE ROUTES
// ════════════════════════════════════════

/**
 * @swagger
 * /garage:
 *   get:
 *     tags: [Garage]
 *     summary: Get garage info & settings
 *     responses:
 *       200:
 *         description: Garage details
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/Garage'
 *   put:
 *     tags: [Garage]
 *     summary: Update garage info (owner/admin only)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Garage'
 *     responses:
 *       200:
 *         description: Garage updated
 */

// ════════════════════════════════════════
// REMINDER ROUTES
// ════════════════════════════════════════

/**
 * @swagger
 * /reminders:
 *   get:
 *     tags: [Reminders]
 *     summary: List all service reminders
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [pending, sent, completed, dismissed]
 *     responses:
 *       200:
 *         description: Reminder list
 *   post:
 *     tags: [Reminders]
 *     summary: Create a service reminder
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateReminderRequest'
 *     responses:
 *       201:
 *         description: Reminder created
 */

/**
 * @swagger
 * /reminders/upcoming:
 *   get:
 *     tags: [Reminders]
 *     summary: Get upcoming reminders (next 7 days)
 *     responses:
 *       200:
 *         description: Upcoming reminders list
 */

/**
 * @swagger
 * /reminders/trigger-cron:
 *   post:
 *     tags: [Reminders]
 *     summary: Manually trigger reminder cron job (owner/admin)
 *     responses:
 *       200:
 *         description: Cron triggered
 */

/**
 * @swagger
 * /reminders/{id}:
 *   patch:
 *     tags: [Reminders]
 *     summary: Update reminder status
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateReminderStatusRequest'
 *     responses:
 *       200:
 *         description: Status updated
 *   delete:
 *     tags: [Reminders]
 *     summary: Delete reminder (owner/admin only)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Reminder deleted
 */

// ════════════════════════════════════════
// DASHBOARD ROUTES
// ════════════════════════════════════════

/**
 * @swagger
 * /dashboard:
 *   get:
 *     tags: [Dashboard]
 *     summary: Get dashboard statistics
 *     description: Returns aggregated stats — job counts, revenue, recent activity, etc.
 *     responses:
 *       200:
 *         description: Dashboard statistics
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/DashboardStats'
 */

// ════════════════════════════════════════
// PUBLIC ROUTES (NO AUTH)
// ════════════════════════════════════════

/**
 * @swagger
 * /public/estimate/{token}:
 *   get:
 *     tags: [Public]
 *     summary: Get estimation by approval token
 *     security: []
 *     parameters:
 *       - in: path
 *         name: token
 *         required: true
 *         schema:
 *           type: string
 *         description: UUID token from estimation email
 *     responses:
 *       200:
 *         description: Estimation details for customer review
 *       404:
 *         description: Invalid or expired token
 */

/**
 * @swagger
 * /public/estimate/{token}/approve:
 *   post:
 *     tags: [Public]
 *     summary: Approve estimation via token
 *     security: []
 *     parameters:
 *       - in: path
 *         name: token
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Estimation approved successfully
 *       404:
 *         description: Invalid or expired token
 */

// ════════════════════════════════════════
// HEALTH CHECK
// ════════════════════════════════════════

/**
 * @swagger
 * /health:
 *   get:
 *     tags: [Health]
 *     summary: System health check
 *     security: []
 *     description: Liveness only - uptime, memory, CPU and platform info. Does not touch the database (so it cannot keep Neon awake); the DB check is on /admin/health.
 *     responses:
 *       200:
 *         description: System health info
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *                 uptime:
 *                   type: object
 *                   properties:
 *                     process:
 *                       type: string
 *                     system:
 *                       type: string
 *                 memory:
 *                   type: object
 *                 cpu:
 *                   type: object
 *                 environment:
 *                   type: string
 */

// ════════════════════════════════════════
// AUTH — PASSWORD RESET & SESSION
// ════════════════════════════════════════

/**
 * @swagger
 * /auth/logout:
 *   post:
 *     tags: [Auth]
 *     summary: Clear the auth cookie
 *     description: >
 *       Clears the httpOnly cookie. Mobile clients hold the JWT themselves and
 *       simply discard it, so this is a no-op for them.
 *     security: []
 *     responses:
 *       200:
 *         description: Logged out
 */

/**
 * @swagger
 * /auth/forgotpassword:
 *   post:
 *     tags: [Auth]
 *     summary: Send a password-reset link (garage owners only)
 *     description: >
 *       Only an account with the `owner` role receives a link. Staff passwords
 *       are managed by their owner or an admin from Settings. The response is
 *       deliberately identical whether or not the email matches an account, so
 *       it cannot be used to discover which addresses are registered.
 *       Rate limited.
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email]
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: owner@garagepulse.com
 *     responses:
 *       200:
 *         description: Always returned when the request is well-formed, regardless of whether the account exists
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/MessageResponse'
 *       429:
 *         description: Too many reset requests
 */

/**
 * @swagger
 * /auth/resetpassword/{token}:
 *   put:
 *     tags: [Auth]
 *     summary: Set a new password using a reset token
 *     security: []
 *     parameters:
 *       - in: path
 *         name: token
 *         required: true
 *         schema:
 *           type: string
 *         description: Token from the emailed reset link
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [password]
 *             properties:
 *               password:
 *                 type: string
 *                 minLength: 6
 *                 example: newsecurepass123
 *     responses:
 *       200:
 *         description: Password updated, returns a fresh session
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AuthResponse'
 *       400:
 *         description: Token invalid or expired
 *       429:
 *         description: Too many attempts
 */

/**
 * @swagger
 * /auth/changepassword:
 *   put:
 *     tags: [Auth]
 *     summary: Change your own password (alias of /auth/updatepassword)
 *     description: >
 *       Identical behaviour to `PUT /auth/updatepassword`. Both paths exist
 *       because published mobile builds call one and the web app the other —
 *       neither can be removed without breaking a client in the wild.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ChangePasswordRequest'
 *     responses:
 *       200:
 *         description: Password changed
 *       401:
 *         description: Current password incorrect
 */

/**
 * @swagger
 * /auth/account:
 *   delete:
 *     tags: [Auth]
 *     summary: Delete your own account
 *     description: >
 *       Self-service deletion, confirmed by re-entering the password. An owner's
 *       deletion removes every garage they own and everything in those garages
 *       (staff, customers, vehicles, job cards, invoices, reminders). A staff
 *       member's deletion removes only their user; job cards they worked keep
 *       their history with the mechanic / advisor reference cleared. The session
 *       cookie is cleared; any bearer token stops working because the user no
 *       longer exists. Rate limited to five attempts per 15 minutes per IP.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [password]
 *             properties:
 *               password:
 *                 type: string
 *                 description: The caller's current password
 *     responses:
 *       200:
 *         description: Account deleted
 *       401:
 *         description: Password incorrect
 *       429:
 *         description: Too many attempts
 */

/**
 * @swagger
 * /auth/verification:
 *   get:
 *     tags: [Auth]
 *     summary: Verified state of the caller's email and phone (owner only)
 *     description: >
 *       The same two timestamps ride on every auth payload as
 *       `emailVerifiedAt` / `phoneVerifiedAt`; this endpoint exists so the
 *       Settings card can refresh them without re-fetching the session.
 *     responses:
 *       200:
 *         description: Current values and when each was verified (`null` = not verified)
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean }
 *                 data: { $ref: '#/components/schemas/VerificationStatus' }
 *       403:
 *         description: Caller is not an owner
 */

/**
 * @swagger
 * /auth/verification/{channel}/send:
 *   post:
 *     tags: [Auth]
 *     summary: Send a six-digit verification code to the caller's email or phone (owner only)
 *     description: >
 *       The code lives ten minutes and is stored only as a hash. A second
 *       request within a minute, or a sixth within an hour, is refused with
 *       429. If the channel is already verified nothing is sent and the
 *       response says `already-verified`. In production a server without
 *       SMTP (for email) or Twilio (for phone) answers 503 rather than
 *       pretending to send. Rate limited per IP as well.
 *     parameters:
 *       - in: path
 *         name: channel
 *         required: true
 *         schema: { type: string, enum: [email, phone] }
 *     responses:
 *       200:
 *         description: Code sent, or the channel was already verified
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean }
 *                 data: { $ref: '#/components/schemas/VerificationSendResult' }
 *       400:
 *         description: Unknown channel, or the phone number cannot be validated for the garage's country
 *       403:
 *         description: Caller is not an owner
 *       429:
 *         description: Resend cooldown or hourly cap reached
 *       503:
 *         description: Email or SMS delivery is not configured on this server
 */

/**
 * @swagger
 * /auth/verification/{channel}/confirm:
 *   post:
 *     tags: [Auth]
 *     summary: Confirm a verification code (owner only)
 *     description: >
 *       Five wrong codes burn the challenge and a new one must be requested.
 *       A code is refused if the address it was sent to has changed since.
 *       Confirming an already-verified channel is a no-op 200.
 *     parameters:
 *       - in: path
 *         name: channel
 *         required: true
 *         schema: { type: string, enum: [email, phone] }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [code]
 *             properties:
 *               code:
 *                 type: string
 *                 pattern: '^[0-9]{6}$'
 *                 example: '482913'
 *     responses:
 *       200:
 *         description: Verified; the updated user with the channel's `*VerifiedAt` set
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean }
 *                 data: { $ref: '#/components/schemas/User' }
 *       400:
 *         description: Wrong code (attempts remaining in the message), expired, burned, or the address changed
 *       403:
 *         description: Caller is not an owner
 *       429:
 *         description: Too many attempts from this IP
 */

// ════════════════════════════════════════
// GARAGE — BRANCHES
// ════════════════════════════════════════

/**
 * @swagger
 * /garage/branches:
 *   get:
 *     tags: [Garage]
 *     summary: List every branch owned by the caller (owner only)
 *     responses:
 *       200:
 *         description: Branch list, each with its resolved locale
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 count: { type: number }
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Garage'
 *       403:
 *         description: Caller is not an owner
 *   post:
 *     tags: [Garage]
 *     summary: Create an additional branch (owner only)
 *     description: >
 *       The new branch inherits `country` and the seeded settings from the
 *       owner's oldest garage. Branch names must be unique per owner.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, phone]
 *             properties:
 *               name: { type: string, example: 'Downtown Branch' }
 *               phone: { type: string, example: '9876543210' }
 *               email: { type: string, format: email }
 *               gstNumber: { type: string }
 *               address: { $ref: '#/components/schemas/Address' }
 *     responses:
 *       201:
 *         description: Branch created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Garage'
 *       400:
 *         description: Duplicate branch name, or the free-plan branch cap was reached
 */

/**
 * @swagger
 * /garage/branches/{id}/staff:
 *   get:
 *     tags: [Garage]
 *     summary: List the staff assigned to one branch (owner only)
 *     description: Used to preview who is affected before deleting a branch.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Staff assigned to that branch
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/User'
 *       403:
 *         description: Caller is not the owner of that branch
 */

/**
 * @swagger
 * /garage/branches/{id}:
 *   delete:
 *     tags: [Garage]
 *     summary: Delete a branch (owner only)
 *     description: >
 *       Refuses to delete an owner's last remaining branch. Staff assigned to
 *       the branch must be handled explicitly via `staffAction`: `delete`
 *       removes them, `reassign` moves them to `reassignToGarageId`. All data
 *       scoped to the branch is removed with it.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               staffAction:
 *                 type: string
 *                 enum: [delete, reassign]
 *               reassignToGarageId:
 *                 type: string
 *                 description: Required when staffAction is 'reassign'
 *     responses:
 *       200:
 *         description: Branch deleted
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 data:
 *                   type: object
 *                   properties:
 *                     fallbackGarageId:
 *                       type: string
 *                       description: Branch the caller is switched to if the deleted one was active
 *       400:
 *         description: Last remaining branch, or staff present with no staffAction given
 */

// ════════════════════════════════════════
// META — REFERENCE DATA
// ════════════════════════════════════════

/**
 * @swagger
 * /meta/countries:
 *   get:
 *     tags: [Meta]
 *     summary: Countries offered in the signup and settings pickers
 *     description: >
 *       Unauthenticated on purpose — the registration form needs this before a
 *       user exists. Static reference data; clients cache it per page load.
 *       Lists the Play Store launch markets only (`LAUNCH_COUNTRY_CODES`);
 *       other countries in the table remain valid for garages that already
 *       have them but are not offered to new owners.
 *     security: []
 *     responses:
 *       200:
 *         description: Supported countries
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/CountryOption'
 */

/**
 * @swagger
 * /meta/plans:
 *   get:
 *     tags: [Meta]
 *     summary: The Free / Plus / Pro catalog with prices for a country
 *     description: >
 *       Unauthenticated — the Pricing page is readable before signing in.
 *       Prices are fixed local price points per country, never a live FX
 *       conversion; an unknown or omitted country resolves to the USD
 *       defaults. `purchasing.enabled` is false until payments exist, and
 *       `purchasing.message` is what both clients show on the plan buttons
 *       instead of a checkout, so enabling purchasing needs no app release.
 *     security: []
 *     parameters:
 *       - in: query
 *         name: country
 *         schema: { type: string, example: 'AE' }
 *         description: ISO 3166-1 alpha-2 of the garage; resolves the currency and price points
 *     responses:
 *       200:
 *         description: Plan catalog
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 data: { $ref: '#/components/schemas/PlanCatalog' }
 */

// ════════════════════════════════════════
// DASHBOARD — CHARTS
// ════════════════════════════════════════

/**
 * @swagger
 * /dashboard/charts:
 *   get:
 *     tags: [Dashboard]
 *     summary: Revenue trend and job-status breakdown for a date range
 *     description: >
 *       Axis labels are formatted server-side in the garage's locale, so the
 *       client renders them as-is.
 *     parameters:
 *       - in: query
 *         name: startDate
 *         required: true
 *         schema: { type: string, format: date }
 *       - in: query
 *         name: endDate
 *         required: true
 *         schema: { type: string, format: date }
 *       - in: query
 *         name: groupBy
 *         schema:
 *           type: string
 *           enum: [day, week, month]
 *           default: day
 *     responses:
 *       200:
 *         description: Chart data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 data:
 *                   type: object
 *                   properties:
 *                     revenueTrend:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           key: { type: string }
 *                           label: { type: string, description: 'Pre-formatted in the garage locale' }
 *                           revenue: { type: number }
 *                           invoiceCount: { type: number }
 *                     jobStatusBreakdown:
 *                       type: object
 *                       additionalProperties: { type: number }
 */

/**
 * @swagger
 * /dashboard/monthly:
 *   get:
 *     tags: [Dashboard]
 *     summary: Monthly business metrics (owner, admin)
 *     description: >
 *       Revenue (paid invoices by paid date), services (invoices raised),
 *       expenses (by expense date) and net profit for one month, with the
 *       same figures for the previous month and the month's expenses broken
 *       out by category. Month boundaries are server-local, like the rest
 *       of the dashboard.
 *     parameters:
 *       - in: query
 *         name: month
 *         schema:
 *           type: string
 *           example: 2026-09
 *         description: YYYY-MM; defaults to the current month
 *     responses:
 *       200:
 *         description: Monthly metrics
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 data:
 *                   $ref: '#/components/schemas/MonthlyMetrics'
 *       400:
 *         description: Month is not YYYY-MM
 */

// ════════════════════════════════════════
// EXPENSES
// ════════════════════════════════════════

/**
 * @swagger
 * /expenses:
 *   get:
 *     tags: [Expenses]
 *     summary: List expenses (owner, admin)
 *     description: >
 *       Newest first. The response also carries `totalAmount`, the sum of
 *       every expense matching the filters, not just the page.
 *     parameters:
 *       - in: query
 *         name: month
 *         schema: { type: string, example: '2026-09' }
 *         description: YYYY-MM to limit to one month
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *           enum: [parts, salaries, rent, utilities, tools, marketing, transport, other]
 *       - in: query
 *         name: search
 *         schema: { type: string }
 *         description: Matches the title
 *       - in: query
 *         name: page
 *         schema: { type: integer }
 *       - in: query
 *         name: limit
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Expense list with `totalAmount`
 *   post:
 *     tags: [Expenses]
 *     summary: Record an expense (owner, admin)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateExpenseRequest'
 *     responses:
 *       201:
 *         description: Expense recorded
 */

/**
 * @swagger
 * /expenses/{id}:
 *   get:
 *     tags: [Expenses]
 *     summary: Get one expense (owner, admin)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Expense
 *       404:
 *         description: Not found
 *   put:
 *     tags: [Expenses]
 *     summary: Update an expense (owner, admin)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateExpenseRequest'
 *     responses:
 *       200:
 *         description: Expense updated
 *   delete:
 *     tags: [Expenses]
 *     summary: Delete an expense (owner, admin)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Expense deleted
 */

// ════════════════════════════════════════
// VEHICLES — SERVICE HISTORY
// ════════════════════════════════════════

/**
 * @swagger
 * /vehicles/{id}/history:
 *   get:
 *     tags: [Vehicles]
 *     summary: Paginated job-card history for one vehicle
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *       - in: query
 *         name: page
 *         schema: { type: number, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: number, default: 10 }
 *     responses:
 *       200:
 *         description: Job cards for this vehicle, newest first
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/PaginatedResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/JobCard'
 *       404:
 *         description: Vehicle not found in the caller's garage
 */

// ════════════════════════════════════════
// USERS — ACTIVATE / DEACTIVATE
// ════════════════════════════════════════

/**
 * @swagger
 * /users/{id}/{action}:
 *   patch:
 *     tags: [Users]
 *     summary: Activate or deactivate a staff member (owner/admin only)
 *     description: >
 *       Deactivating blocks sign-in while preserving the person's history on
 *       job cards and invoices — prefer it to deletion.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *       - in: path
 *         name: action
 *         required: true
 *         schema:
 *           type: string
 *           enum: [activate, deactivate]
 *     responses:
 *       200:
 *         description: Staff status updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       404:
 *         description: Staff member not found in the caller's garage
 */

// ════════════════════════════════════════
// ADMIN — PLATFORM CONSOLE
// ════════════════════════════════════════
// Cross-tenant by design and gated behind a separate super-admin JWT
// (AdminAuth), not the per-garage BearerAuth used everywhere else.

/**
 * @swagger
 * /admin/login:
 *   post:
 *     tags: [Admin]
 *     summary: Sign in to the platform-admin console
 *     description: >
 *       Credentials are stored in the `admins` collection and managed with
 *       `scripts/manageAdmin.ts` — there is no endpoint that creates an admin.
 *       Issues a token valid for 4 hours, signed with `SUPER_ADMIN_SECRET`,
 *       which is a different secret from normal user JWTs. Deactivating an
 *       admin revokes its live tokens on their next request.
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoginRequest'
 *     responses:
 *       200:
 *         description: Admin token issued
 *       401:
 *         description: Invalid admin credentials
 */

/**
 * @swagger
 * /admin/verify:
 *   get:
 *     tags: [Admin]
 *     summary: Check that an admin token is still valid
 *     security:
 *       - AdminAuth: []
 *     responses:
 *       200:
 *         description: Token valid
 *       401:
 *         description: Token missing, invalid or expired
 */

/**
 * @swagger
 * /admin/stats:
 *   get:
 *     tags: [Admin]
 *     summary: Platform-wide counts and revenue
 *     description: >
 *       Revenue is summed across every tenant and can therefore mix
 *       currencies — it carries no single currency and must not be rendered
 *       with one.
 *     security:
 *       - AdminAuth: []
 *     responses:
 *       200:
 *         description: Platform statistics
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /admin/garages:
 *   get:
 *     tags: [Admin]
 *     summary: Every garage, with per-garage counts, revenue and resolved locale
 *     security:
 *       - AdminAuth: []
 *     responses:
 *       200:
 *         description: Enriched garage list
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /admin/garages/{id}:
 *   delete:
 *     tags: [Admin]
 *     summary: Delete an ownerless (orphaned) garage
 *     description: >
 *       Deliberately refuses any garage that still has an owner — that is a
 *       real business with real data. This exists to clean up garages left
 *       behind by a registration failure.
 *     security:
 *       - AdminAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Orphaned garage deleted
 *       400:
 *         description: Refused — the garage has an owner
 *       404:
 *         description: Garage not found
 */

/**
 * @swagger
 * /admin/users:
 *   get:
 *     tags: [Admin]
 *     summary: Every user across all garages
 *     security:
 *       - AdminAuth: []
 *     responses:
 *       200:
 *         description: User list
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /admin/users/{id}:
 *   delete:
 *     tags: [Admin]
 *     summary: Delete a user, cascading their data
 *     description: >
 *       Deleting an owner also deletes every garage they own and all data
 *       scoped to those garages. Deleting a staff member removes only that
 *       account. Irreversible.
 *     security:
 *       - AdminAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: User deleted, with a summary of what was cascaded
 *       404:
 *         description: User not found
 */

/**
 * @swagger
 * /admin/health:
 *   get:
 *     tags: [Admin]
 *     summary: Process, memory, CPU and database health
 *     security:
 *       - AdminAuth: []
 *     responses:
 *       200:
 *         description: System health
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /admin/mygarage:
 *   get:
 *     tags: [Admin]
 *     summary: MyGarage figures for the admin console
 *     description: >
 *       Counts from the MyGarage database: accounts and activity, sign-ups and
 *       deletions per day (last 30 days, India time), Plus subscriptions and
 *       invite grants, invites, backup records per table, cloud files and
 *       shared garages, and the 25 newest accounts. steps counts the people who
 *       signed up, have backup, a vehicle, a document, a fuel, service or expense
 *       entry, and who saved something in 30 days. activity lists the last 10
 *       things people did (email, name, action added, edited, deleted or joined,
 *       tbl or null, count, and at in milliseconds). Records are encrypted on the
 *       phone, so what they say is never available. Returns connected false when
 *       MyGarage is off on this server.
 *     security:
 *       - AdminAuth: []
 *     responses:
 *       200:
 *         description: MyGarage figures, or connected false
 *       401:
 *         description: Unauthorized
 */

// ════════════════════════════════════════
// META — APP RELEASE
// ════════════════════════════════════════

/**
 * @swagger
 * /meta/app-update:
 *   get:
 *     tags: [Meta]
 *     summary: Whether the calling app build should update, and whether it must
 *     description: >
 *       Unauthenticated on purpose — this runs on a cold start before anyone has
 *       logged in, and again on resume from background. Both query params are
 *       optional: a missing, empty or unparseable version, an unknown platform, a
 *       missing policy document, or a policy with enabled false all return
 *       updateAvailable false and updateRequired false with a 200. This handler
 *       has no 4xx by design — the client must fail open regardless, and a 400
 *       would only invite someone to handle it properly later, which is how a
 *       fail-closed branch gets written. Sent with Cache-Control no-store,
 *       because the answer is per-version and no proxy may share one.
 *     security: []
 *     parameters:
 *       - in: query
 *         name: platform
 *         required: false
 *         schema: { type: string, enum: [android, ios] }
 *       - in: query
 *         name: version
 *         required: false
 *         schema: { type: string, example: '1.0.9' }
 *         description: The app's own semver, from app.json
 *     responses:
 *       200:
 *         description: The decision for this build
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 data:
 *                   $ref: '#/components/schemas/AppUpdateDecision'
 */

/**
 * @swagger
 * /admin/app-release:
 *   get:
 *     tags: [Admin]
 *     summary: Read the mobile release policy for a platform
 *     description: >
 *       Returns null in data when no policy has been saved yet. That is a normal
 *       state, not a 404 — the console has to render and create from it.
 *     security:
 *       - AdminAuth: []
 *     parameters:
 *       - in: query
 *         name: platform
 *         required: false
 *         schema: { type: string, enum: [android, ios], default: android }
 *     responses:
 *       200:
 *         description: The stored policy, or null
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 data:
 *                   $ref: '#/components/schemas/AppReleasePolicy'
 *       401:
 *         description: Unauthorized
 *   put:
 *     tags: [Admin]
 *     summary: Save the mobile release policy for a platform
 *     description: >
 *       Upserts one document per platform. PUT with a full body rather than
 *       PATCH: the console's form owns every field, and a partial update on a
 *       document whose most dangerous field is minSupportedVersion invites "the
 *       field I omitted kept its old value".
 *     security:
 *       - AdminAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AppReleasePolicy'
 *     responses:
 *       200:
 *         description: The saved policy
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 data:
 *                   $ref: '#/components/schemas/AppReleasePolicy'
 *       400:
 *         description: >
 *           Malformed version, a non-https store URL, or — the one that matters —
 *           a minSupportedVersion newer than latestVersion, which would block
 *           every user including anyone already on the newest build.
 *       401:
 *         description: Unauthorized
 */

// ════════════════════════════════════════
// CHANGE REQUEST ROUTES
// ════════════════════════════════════════

/**
 * @swagger
 * /change-requests:
 *   get:
 *     tags: [Change Requests]
 *     summary: List change requests
 *     description: >
 *       Owners and admins see every request in the active branch; other roles
 *       see only the requests they raised. Newest first.
 *     parameters:
 *       - in: query
 *         name: status
 *         schema: { type: string, enum: [pending, approved, rejected, withdrawn] }
 *       - in: query
 *         name: type
 *         schema: { type: string, enum: [odometer_correction, job_card_cancellation, invoice_cancellation] }
 *       - in: query
 *         name: targetId
 *         schema: { type: string }
 *       - in: query
 *         name: page
 *         schema: { type: integer }
 *       - in: query
 *         name: limit
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Paginated list envelope of ChangeRequest
 *       400:
 *         description: Unknown status or type
 *   post:
 *     tags: [Change Requests]
 *     summary: Ask an owner or admin to make a change (service_advisor, mechanic, receptionist)
 *     description: Notifies the branch owner and its active admins, in-app and by push.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RaiseChangeRequest'
 *     responses:
 *       201:
 *         description: The pending request
 *         content:
 *           application/json:
 *             schema: { type: object, properties: { success: { type: boolean }, data: { $ref: '#/components/schemas/ChangeRequest' } } }
 *       400:
 *         description: Unknown type, invalid payload, or the item is not eligible (already closed, same reading)
 *       403:
 *         description: Owners and admins make the change directly
 *       404:
 *         description: Job card or invoice not found in this garage
 *       409:
 *         description: A request of this type is already pending for this item
 */

/**
 * @swagger
 * /change-requests/{id}:
 *   get:
 *     tags: [Change Requests]
 *     summary: Get one change request
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: ChangeRequest
 *       404:
 *         description: Not found, or raised by another staff member
 */

/**
 * @swagger
 * /change-requests/{id}/approve:
 *   put:
 *     tags: [Change Requests]
 *     summary: Approve and apply (owner, admin)
 *     description: >
 *       Applies the change through the same code as a direct owner action. If
 *       it cannot be applied the request stays pending and the error says why.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ChangeRequestDecision'
 *     responses:
 *       200:
 *         description: The approved request
 *       400:
 *         description: Note longer than 500 characters, or the item can no longer take this change (for example the job card is already delivered or cancelled)
 *       403:
 *         description: Not an owner or admin
 *       404:
 *         description: Not found
 *       409:
 *         description: Already decided or withdrawn; the item no longer exists; or the odometer changed since the request was raised
 */

/**
 * @swagger
 * /change-requests/{id}/reject:
 *   put:
 *     tags: [Change Requests]
 *     summary: Reject with an optional note (owner, admin)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ChangeRequestDecision'
 *     responses:
 *       200:
 *         description: The rejected request
 *       400:
 *         description: Note longer than 500 characters
 *       403:
 *         description: Not an owner or admin
 *       404:
 *         description: Not found
 *       409:
 *         description: Already decided or withdrawn
 */

/**
 * @swagger
 * /change-requests/{id}/withdraw:
 *   put:
 *     tags: [Change Requests]
 *     summary: Withdraw a pending request (the requester only)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: The withdrawn request
 *       403:
 *         description: Raised by someone else
 *       404:
 *         description: Not found
 *       409:
 *         description: Already decided or withdrawn
 */

// ════════════════════════════════════════
// NOTIFICATION ROUTES
// ════════════════════════════════════════

/**
 * @swagger
 * /notifications:
 *   get:
 *     tags: [Notifications]
 *     summary: The caller's notifications, newest first, across every branch
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer }
 *       - in: query
 *         name: limit
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Paginated list envelope of Notification
 */

/**
 * @swagger
 * /notifications/unread-count:
 *   get:
 *     tags: [Notifications]
 *     summary: Unread count for the bell
 *     responses:
 *       200:
 *         description: '{ success, data: { count } }'
 */

/**
 * @swagger
 * /notifications/stream:
 *   get:
 *     tags: [Notifications]
 *     summary: Live "your unread count changed" signal for the web bell (Server-Sent Events)
 *     description: >
 *       Sends `event: changed` with `data: {}` whenever the caller's unread count may
 *       have moved; it never carries notification content, so re-read
 *       /notifications/unread-count on each one. Authenticated by the `token` cookie,
 *       because EventSource cannot send an Authorization header. A `: ping` comment
 *       every 25 s keeps proxies from timing out; the server ends the stream after
 *       5 minutes and the browser reconnects after the `retry` hint (3000 ms).
 *     responses:
 *       200:
 *         description: An endless text/event-stream (not the JSON envelope)
 *         content:
 *           text/event-stream:
 *             schema:
 *               type: string
 *       401:
 *         description: No session, or it expired
 *       403:
 *         description: Account has been deactivated
 */

/**
 * @swagger
 * /notifications/read-all:
 *   put:
 *     tags: [Notifications]
 *     summary: Mark every notification read
 *     responses:
 *       200:
 *         description: '{ success, data: { updated } }'
 */

/**
 * @swagger
 * /notifications/{id}/read:
 *   put:
 *     tags: [Notifications]
 *     summary: Mark one notification read
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: The notification
 *       404:
 *         description: Not found or not the caller's
 */

/**
 * @swagger
 * /notifications/push-token:
 *   post:
 *     tags: [Notifications]
 *     summary: Register this device for push
 *     description: Upserts on the token, so a shared phone moves to whoever signed in last.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/PushTokenRequest'
 *     responses:
 *       200:
 *         description: Registered
 *       400:
 *         description: Not an Expo push token
 *   delete:
 *     tags: [Notifications]
 *     summary: Unregister this device (on an explicit Log Out)
 *     description: Removes the token only if it belongs to the caller.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/PushTokenRequest'
 *     responses:
 *       200:
 *         description: Removed (or was not the caller's)
 *       400:
 *         description: Push token missing
 */

// --- MyGarage ---

/**
 * @swagger
 * /mygarage/auth/google:
 *   post:
 *     tags: [MyGarage]
 *     summary: Sign in with a Google id token
 *     description: Creates the user on first sign-in. The token must be for the MyGarage web client id.
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [idToken]
 *             properties:
 *               idToken: { type: string }
 *     responses:
 *       200:
 *         description: Signed in
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 data:
 *                   $ref: '#/components/schemas/MyGarageSession'
 *       400:
 *         description: Body missing or not valid
 *       401:
 *         description: Google sign-in failed
 *       429:
 *         description: Too many attempts
 * /mygarage/auth/refresh:
 *   post:
 *     tags: [MyGarage]
 *     summary: Swap a refresh token for a new session
 *     description: Refresh tokens are single use. The old one stops working.
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [refreshToken]
 *             properties:
 *               refreshToken: { type: string }
 *     responses:
 *       200:
 *         description: New session
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 data:
 *                   $ref: '#/components/schemas/MyGarageSession'
 *       400:
 *         description: Body missing or not valid
 *       401:
 *         description: Refresh token unknown, used or expired
 *       429:
 *         description: Too many attempts
 * /mygarage/auth/sign-out:
 *   post:
 *     tags: [MyGarage]
 *     summary: Revoke a refresh token
 *     description: Succeeds for any well-formed body, even if the token is unknown.
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [refreshToken]
 *             properties:
 *               refreshToken: { type: string }
 *     responses:
 *       200:
 *         description: Signed out
 *       400:
 *         description: Body missing or not valid
 *       429:
 *         description: Too many attempts
 * /mygarage/me:
 *   get:
 *     tags: [MyGarage]
 *     summary: The signed-in MyGarage user
 *     security: [{ MyGarageBearer: [] }]
 *     responses:
 *       200:
 *         description: The user
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 data:
 *                   $ref: '#/components/schemas/MyGarageUser'
 *       401:
 *         description: Session ended
 * /mygarage/account:
 *   delete:
 *     tags: [MyGarage]
 *     summary: Delete the signed-in MyGarage account
 *     description: Removes every stored file from cloud storage, then the account and all its synced data. Safe to retry after a 502.
 *     security: [{ MyGarageBearer: [] }]
 *     responses:
 *       200:
 *         description: Account deleted
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 message: { type: string, example: Account deleted }
 *       401:
 *         description: Session ended
 *       502:
 *         description: A file could not be removed; nothing else was deleted, try again
 * /mygarage/key:
 *   get:
 *     tags: [MyGarage]
 *     summary: The user data key
 *     description: 32 random bytes, base64. The phone encrypts its records with it. Stable for the life of the account.
 *     security: [{ MyGarageBearer: [] }]
 *     responses:
 *       200:
 *         description: The key
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 data:
 *                   type: object
 *                   properties:
 *                     key: { type: string, description: base64 of 32 bytes }
 *       401:
 *         description: Session ended
 * /mygarage/v2/app/version:
 *   get:
 *     tags: [MyGarage]
 *     summary: Which app builds must update before use
 *     description: Public and database-free. Set by MYGARAGE_MIN_VERSION_CODE and MYGARAGE_BLOCKED_VERSION_CODES.
 *     responses:
 *       200:
 *         description: The rule
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 data:
 *                   type: object
 *                   properties:
 *                     minVersionCode: { type: integer, example: 9 }
 *                     blockedVersionCodes: { type: array, items: { type: integer }, example: [11] }
 * /mygarage/v2/sync/pull:
 *   post:
 *     tags: [MyGarage]
 *     summary: Pull changes from the personal scope and every garage the user is in
 *     description: Deletions are sent like edits. A phone with no records may send skipDeleted to leave out what is already deleted.
 *     security: [{ MyGarageBearer: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [cursors]
 *             properties:
 *               cursors:
 *                 type: object
 *                 description: Position per scope (personal or a garage id). A missing scope starts at 0. At most 50.
 *                 additionalProperties: { type: integer, minimum: 0 }
 *               limit: { type: integer, minimum: 1, maximum: 500, default: 500 }
 *               skipDeleted:
 *                 type: object
 *                 description: Send {} on the first page, then the skipDeleted of the previous page. Only deletions up to that position are left out.
 *                 additionalProperties: { type: integer, minimum: 0 }
 *     responses:
 *       200:
 *         description: A page of changes in seq order
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 data:
 *                   type: object
 *                   properties:
 *                     changes:
 *                       type: array
 *                       items:
 *                         allOf:
 *                           - $ref: '#/components/schemas/MyGarageChange'
 *                           - type: object
 *                             properties:
 *                               scope: { type: string, example: personal }
 *                               seq: { type: integer }
 *                     cursors: { type: object, additionalProperties: { type: integer } }
 *                     more: { type: boolean }
 *                     remaining: { type: integer, description: Changes still to pull after this page }
 *                     skipDeleted: { type: object, additionalProperties: { type: integer }, description: Only when the request had it }
 *       400:
 *         description: The body is not in the expected format
 *       401:
 *         description: Session ended
 * /mygarage/v2/billing/entitlement:
 *   get:
 *     tags: [MyGarage]
 *     summary: Whether the signed-in user has MyGarage Plus and sees ads
 *     security: [{ MyGarageBearer: [] }]
 *     responses:
 *       200:
 *         description: The entitlement
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 data: { $ref: '#/components/schemas/MyGarageEntitlement' }
 *       401:
 *         description: Session ended
 * /mygarage/v2/billing/verify:
 *   post:
 *     tags: [MyGarage]
 *     summary: Check a Google Play purchase and tie it to this account
 *     description: Asks Google Play for the token's state, stores it, acknowledges a new purchase, and returns the entitlement. Also used by Restore purchases.
 *     security: [{ MyGarageBearer: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [purchaseToken]
 *             properties:
 *               purchaseToken: { type: string, maxLength: 1024 }
 *     responses:
 *       200:
 *         description: The entitlement after this purchase
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 data: { $ref: '#/components/schemas/MyGarageEntitlement' }
 *       400:
 *         description: Body missing or not valid
 *       401:
 *         description: Session ended
 *       404:
 *         description: Google Play does not know this purchase
 *       409:
 *         description: The purchase belongs to another MyGarage account
 *       503:
 *         description: Purchases are not set up, or Google Play failed
 * /mygarage/v2/billing/notifications:
 *   post:
 *     tags: [MyGarage]
 *     summary: Google Play Real-time Developer Notifications (Pub/Sub push)
 *     description: Called only by Google Pub/Sub with its OIDC token. Re-reads the purchase from Google Play. 204 for anything handled or unusable; 503 asks Pub/Sub to retry.
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               message:
 *                 type: object
 *                 properties:
 *                   data: { type: string, description: base64 JSON of Play's DeveloperNotification }
 *                   messageId: { type: string }
 *               subscription: { type: string }
 *     responses:
 *       204:
 *         description: Handled, or not usable (not retried)
 *       401:
 *         description: Not Google's push token
 *       503:
 *         description: Purchases are not set up or Google Play failed; Pub/Sub retries
 * /mygarage/sync/push:
 *   post:
 *     tags: [MyGarage]
 *     summary: Push changed records
 *     description: Last write wins on updatedAt. An equal or older updatedAt is skipped.
 *     security: [{ MyGarageBearer: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [changes]
 *             properties:
 *               changes:
 *                 type: array
 *                 maxItems: 200
 *                 items:
 *                   $ref: '#/components/schemas/MyGarageChange'
 *     responses:
 *       200:
 *         description: Counts of stored and skipped changes
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 data:
 *                   type: object
 *                   properties:
 *                     accepted: { type: integer }
 *                     skipped: { type: integer }
 *       400:
 *         description: Data not in the expected format
 *       401:
 *         description: Session ended
 *       413:
 *         description: Body over 1 MB
 * /mygarage/sync/pull:
 *   get:
 *     tags: [MyGarage]
 *     summary: Pull changes after a position
 *     security: [{ MyGarageBearer: [] }]
 *     parameters:
 *       - in: query
 *         name: since
 *         schema: { type: integer, minimum: 0, default: 0 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, minimum: 1, maximum: 500, default: 500 }
 *     responses:
 *       200:
 *         description: A page of changes in seq order
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 data:
 *                   $ref: '#/components/schemas/MyGaragePull'
 *       400:
 *         description: since is not a non-negative integer
 *       401:
 *         description: Session ended
 * /mygarage/files/{fileId}/upload-url:
 *   post:
 *     tags: [MyGarage]
 *     summary: Get a signed URL to upload an encrypted file
 *     description: PUT the ciphertext to the returned URL, then call complete. Size is in ciphertext bytes. Limits are 25 MB per file and 1 GB per user.
 *     security: [{ MyGarageBearer: [] }]
 *     parameters:
 *       - in: path
 *         name: fileId
 *         required: true
 *         schema: { type: string, format: uuid }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [size]
 *             properties:
 *               size: { type: integer, minimum: 1, maximum: 26214400 }
 *     responses:
 *       200:
 *         description: A signed upload URL
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 data:
 *                   $ref: '#/components/schemas/MyGarageFileUrl'
 *       400:
 *         description: fileId is not a UUID or size is not valid
 *       401:
 *         description: Session ended
 *       413:
 *         description: File over 25 MB, or the cloud storage quota is full
 *       502:
 *         description: File storage is unavailable
 * /mygarage/files/{fileId}/complete:
 *   post:
 *     tags: [MyGarage]
 *     summary: Confirm an upload finished
 *     description: Checks the object in storage and records its real size.
 *     security: [{ MyGarageBearer: [] }]
 *     parameters:
 *       - in: path
 *         name: fileId
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: The stored size in bytes
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 data:
 *                   type: object
 *                   properties:
 *                     size: { type: integer }
 *       400:
 *         description: fileId is not a UUID
 *       401:
 *         description: Session ended
 *       404:
 *         description: No upload was requested for this file
 *       409:
 *         description: The object is not in storage yet
 *       413:
 *         description: The uploaded object is over 25 MB and was removed
 *       502:
 *         description: File storage is unavailable
 * /mygarage/files/{fileId}/download-url:
 *   get:
 *     tags: [MyGarage]
 *     summary: Get a signed URL to download an encrypted file
 *     security: [{ MyGarageBearer: [] }]
 *     parameters:
 *       - in: path
 *         name: fileId
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: A signed download URL
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 data:
 *                   $ref: '#/components/schemas/MyGarageFileUrl'
 *       400:
 *         description: fileId is not a UUID
 *       401:
 *         description: Session ended
 *       404:
 *         description: The file is not in the cloud yet, or belongs to someone else
 *       502:
 *         description: File storage is unavailable
 */

export {};
