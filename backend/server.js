const express = require("express");
const cors = require("cors");
const path = require("path");

const db = require("./db");
const bookingRoutes = require("./routes/BookingRoutes");

const app = express();

const PORT = 5000;

// =====================================================
// SERVER START
// =====================================================

console.log("==========================================");
console.log("AVIORA SERVER FILE STARTED");
console.log("==========================================");

// =====================================================
// MIDDLEWARE
// =====================================================

app.use(cors());
app.use(express.json());

// =====================================================
// IMAGE FOLDERS
// =====================================================

const destinationImagePath = path.join(
    __dirname,
    "../frontend/public/explore_img",
);

const packageImagePath = path.join(
    __dirname,
    "../frontend/public/package_img",
);

console.log("Destination image folder:", destinationImagePath);
console.log("Package image folder:", packageImagePath);
console.log("PACKAGE IMAGE PATH:", packageImagePath);

const fs = require("fs");

console.log("PACKAGE IMAGE FOLDER EXISTS:", fs.existsSync(packageImagePath));

console.log(
    "DUBAI FOLDER EXISTS:",
    fs.existsSync(path.join(packageImagePath, "dubai-luxury-adventure")),
);

console.log(
    "DUBAI IMAGE EXISTS:",
    fs.existsSync(
        path.join(packageImagePath, "dubai-luxury-adventure", "dubai.jpg"),
    ),
);

console.log("FILES INSIDE DUBAI FOLDER:");
console.log(
    fs.readdirSync(path.join(packageImagePath, "dubai-luxury-adventure")),
);
// =====================================================
// STATIC IMAGE ROUTES
// =====================================================

app.use("/explore_img", express.static(destinationImagePath));

app.use("/package_img", express.static(packageImagePath));

// =====================================================
// TEST ROUTE
// =====================================================

app.get("/", (req, res) => {
    res.json({
        message: "AVIORA Travel Management Backend is Running",
        status: "success",
    });
});

// =====================================================
// IMAGE URL HELPER - DESTINATION
// =====================================================

const makeImageUrl = (image) => {
    if (!image) {
        return null;
    }

    const value = String(image).trim();

    if (!value) {
        return null;
    }

    if (value.startsWith("http://") || value.startsWith("https://")) {
        return value;
    }

    if (value.startsWith("/")) {
        return `http://localhost:${PORT}${value}`;
    }

    if (value.startsWith("explore_img/")) {
        return `http://localhost:${PORT}/${value}`;
    }

    return `http://localhost:${PORT}/explore_img/${value}`;
};

// =====================================================
// IMAGE URL HELPER - PACKAGE
// =====================================================
const makePackageImageUrl = (packageCode, image) => {
    if (!image) {
        return null;
    }

    const value = String(image).trim();

    if (!value) {
        return null;
    }

    if (value.startsWith("http://") || value.startsWith("https://")) {
        return value;
    }

    if (value.startsWith("/")) {
        return `http://localhost:${PORT}${value}`;
    }

    if (value.startsWith("package_img/")) {
        return `http://localhost:${PORT}/${value}`;
    }

    return `http://localhost:${PORT}/package_img/${packageCode}/${value}`;
};
// =====================================================
// ARRAY PARSER
// =====================================================

const parseArray = (value) => {
    if (value === null || value === undefined || value === "") {
        return [];
    }

    if (Array.isArray(value)) {
        return value.filter(Boolean);
    }

    if (typeof value === "string") {
        const trimmed = value.trim();

        if (!trimmed) {
            return [];
        }

        try {
            const parsed = JSON.parse(trimmed);

            if (Array.isArray(parsed)) {
                return parsed.filter(Boolean);
            }
        } catch (error) {
            // Not JSON, continue below
        }

        return trimmed
            .split(/[,|;]/)
            .map((item) => item.trim())
            .filter(Boolean);
    }

    return [String(value)];
};

// =====================================================
// =====================================================
// USER AUTHENTICATION
// =====================================================
// =====================================================

// =====================================================
// REGISTER USER
// =====================================================

app.post("/register", (req, res) => {
    console.log("Received registration data:", req.body);

    const { first_name, last_name, email, mobile, country, dob, password } =
        req.body;

    if (
        !first_name ||
        !last_name ||
        !email ||
        !mobile ||
        !country ||
        !dob ||
        !password
    ) {
        return res.status(400).json({
            success: false,
            message: "Please fill all required fields",
        });
    }

    const sql = `
        INSERT INTO users
        (
            fname,
            lname,
            email,
            phoneno,
            country,
            DOB,
            password
        )
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [first_name, last_name, email, mobile, country, dob, password],
        (err, result) => {
            if (err) {
                console.log("Registration error:", err);

                if (err.code === "ER_DUP_ENTRY") {
                    return res.status(409).json({
                        success: false,
                        message: "Email already registered",
                    });
                }

                return res.status(500).json({
                    success: false,
                    message: "Registration failed",
                    error: err.message,
                });
            }

            console.log("User inserted:", result.insertId);

            res.json({
                success: true,
                message: "Registration successful",
            });
        },
    );
});

// =====================================================
// LOGIN USER
// =====================================================

app.post("/login", (req, res) => {
    console.log("Login data:", req.body);

    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: "Email and password are required",
        });
    }

    const sql = `
        SELECT *
        FROM users
        WHERE email = ?
        AND password = ?
        LIMIT 1
    `;

    db.query(sql, [email, password], (err, result) => {
        if (err) {
            console.log("Login database error:", err);

            return res.status(500).json({
                success: false,
                message: "Database error",
                error: err.message,
            });
        }

        if (result.length === 0) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        const user = result[0];

        // Mark user as active
        const updateSql = `
                UPDATE users
                SET is_active = 1
                WHERE email = ?
            `;

        db.query(updateSql, [email], (updateErr) => {
            if (updateErr) {
                console.log("Active status error:", updateErr);
            }

            console.log("Login successful:", user.email);

            return res.json({
                success: true,
                message: "Login successful",
                user: user,
            });
        });
    });
});

// =====================================================
// LOGOUT USER
// =====================================================

app.post("/logout", (req, res) => {
    const { email } = req.body;

    if (!email) {
        return res.status(400).json({
            success: false,
            message: "Email is required",
        });
    }

    const sql = `
        UPDATE users
        SET is_active = 0
        WHERE email = ?
    `;

    db.query(sql, [email], (err) => {
        if (err) {
            console.log("Logout error:", err);

            return res.status(500).json({
                success: false,
                message: "Logout failed",
                error: err.message,
            });
        }

        console.log("User logged out:", email);

        res.json({
            success: true,
            message: "Logout successful",
        });
    });
});

// =====================================================
// GET ACTIVE USERS - ADMIN DASHBOARD
// =====================================================

app.get("/active-users", (req, res) => {
    const sql = `
SELECT
user_id,
    fname,
    lname,
    email,
    phoneno,
    country
        FROM users
        WHERE is_active = 1
        AND account_status = 'Active'
    `;

    db.query(sql, (err, result) => {
        if (err) {
            console.log("Active users error:", err);

            return res.status(500).json({
                success: false,
                message: "Failed to fetch active users",
                error: err.message,
            });
        }

        res.json({
            success: true,
            users: result,
        });
    });
});

// =====================================================
// GET ALL USERS - ADMIN DASHBOARD
// =====================================================

app.get("/users", (req, res) => {
    console.log("Fetching users...");

    const sql = `
SELECT
user_id,
    fname,
    lname,
    email,
    phoneno,
    country,
    DOB,
    is_active,
    account_status
        FROM users
        ORDER BY fname ASC
    `;

    db.query(sql, (err, result) => {
        if (err) {
            console.log("Fetch users error:", err);

            return res.status(500).json({
                success: false,
                message: "Failed to fetch users",
                error: err.message,
            });
        }

        console.log("Users fetched:", result.length);

        const users = result.map((user) => ({
            user_id: user.user_id,

            fname: user.fname,

            lname: user.lname,

            email: user.email,

            mobile: user.phoneno,

            country: user.country,

            dob: user.DOB,

            is_active: user.is_active,

            account_status: user.account_status,
        }));

        res.json({
            success: true,
            users: users,
        });
    });
});

// =====================================================
// ACTIVATE / DEACTIVATE USER ACCOUNT
// =====================================================

app.put("/users/:userId/status", (req, res) => {
    const { userId } = req.params;

    const { account_status } = req.body;

    // -------------------------------------------------
    // VALIDATE ACCOUNT STATUS
    // -------------------------------------------------

    if (account_status !== "Active" && account_status !== "Deactivated") {
        return res.status(400).json({
            success: false,

            message: "Invalid account status",
        });
    }

    // -------------------------------------------------
    // UPDATE ONLY ACCOUNT STATUS
    // -------------------------------------------------
    // IMPORTANT:
    // We DO NOT change is_active.
    //
    // is_active = Online / Offline
    // account_status = Active / Deactivated
    //
    // Bookings, payments and other user data
    // are NOT deleted or changed.
    // -------------------------------------------------

    const sql = `
        UPDATE users
        SET account_status = ?
    WHERE user_id = ?
        `;

    db.query(
        sql,
        [account_status, userId],

        (err, result) => {
            if (err) {
                console.log("Update user account status error:", err);

                return res.status(500).json({
                    success: false,

                    message: "Failed to update account status",

                    error: err.message,
                });
            }

            // -------------------------------------------------
            // USER DOES NOT EXIST
            // -------------------------------------------------

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    success: false,

                    message: "User not found",
                });
            }

            console.log(
                `User ${userId} account status changed to ${account_status} `,
            );

            res.json({
                success: true,

                message:
                    account_status === "Active"
                        ? "User account activated successfully"
                        : "User account deactivated successfully",

                account_status: account_status,
            });
        },
    );
});

// =====================================================
// =====================================================
// DESTINATION APIs
// =====================================================
// =====================================================

// =====================================================
// USER - GET ACTIVE DESTINATIONS
// =====================================================

app.get("/api/destinations", (req, res) => {
    const sql = `
            SELECT *
            FROM destinations
            WHERE is_active = 1
            ORDER BY destination_id ASC
        `;

    db.query(sql, (error, results) => {
        if (error) {
            console.error("USER DESTINATION ERROR:", error);

            return res.status(500).json({
                message: "Database error",
                error: error.message,
            });
        }

        const destinations = results.map((destination) => ({
            ...destination,

            image1: makeImageUrl(destination.image1),

            image2: makeImageUrl(destination.image2),

            image3: makeImageUrl(destination.image3),

            image4: makeImageUrl(destination.image4),

            image5: makeImageUrl(destination.image5),

            image6: makeImageUrl(destination.image6),

            images: [
                destination.image1,
                destination.image2,
                destination.image3,
                destination.image4,
                destination.image5,
                destination.image6,
            ]
                .map(makeImageUrl)
                .filter(Boolean),
        }));

        console.log(`USER: ${destinations.length} active destinations found`);

        res.json(destinations);
    });
});

// =====================================================
// ADMIN - GET ALL DESTINATIONS
// ACTIVE + INACTIVE
// =====================================================

app.get("/api/admin/destinations", (req, res) => {
    const sql = `
            SELECT *
            FROM destinations
            ORDER BY destination_id ASC
        `;

    db.query(sql, (error, results) => {
        if (error) {
            console.error("ADMIN DESTINATION ERROR:", error);

            return res.status(500).json({
                message: "Database error",
                error: error.message,
            });
        }

        console.log(`ADMIN: ${results.length} total destinations found`);

        res.json(results);
    });
});

// =====================================================
// ADMIN - ADD DESTINATION
// =====================================================

app.post("/api/admin/destinations", (req, res) => {
    console.log("");
    console.log("==========================================");
    console.log("ADMIN ADD DESTINATION");
    console.log("==========================================");

    const {
        slug,
        name,
        city,
        country,
        type,
        description,
        best_time,
        starting_price,
        transportation,
        places_to_visit,
        image1,
        image2,
        image3,
        image4,
        image5,
        image6,
        is_active,
    } = req.body;

    if (!slug || !String(slug).trim()) {
        return res.status(400).json({
            message: "Slug is required",
        });
    }

    if (!name || !String(name).trim()) {
        return res.status(400).json({
            message: "Destination name is required",
        });
    }

    if (!country || !String(country).trim()) {
        return res.status(400).json({
            message: "Country is required",
        });
    }

    const activeStatus = Number(is_active) === 0 ? 0 : 1;

    let price = null;

    if (
        starting_price !== null &&
        starting_price !== undefined &&
        String(starting_price).trim() !== ""
    ) {
        const parsedPrice = Number(starting_price);

        if (!Number.isNaN(parsedPrice)) {
            price = parsedPrice;
        }
    }

    const sql = `
            INSERT INTO destinations (
                slug,
                name,
                city,
                country,
                type,
                description,
                best_time,
                starting_price,
                transportation,
                places_to_visit,
                image1,
                image2,
                image3,
                image4,
                image5,
                image6,
                is_active
            )
            VALUES (
                ?, ?, ?, ?, ?,
                ?, ?, ?, ?, ?,
                ?, ?, ?, ?, ?, ?,
                ?
            )
        `;

    const values = [
        String(slug).trim(),

        String(name).trim(),

        city && String(city).trim() ? String(city).trim() : null,

        String(country).trim(),

        type && String(type).trim() ? String(type).trim() : null,

        description && String(description).trim()
            ? String(description).trim()
            : null,

        best_time && String(best_time).trim() ? String(best_time).trim() : null,

        price,

        transportation && String(transportation).trim()
            ? String(transportation).trim()
            : null,

        places_to_visit && String(places_to_visit).trim()
            ? String(places_to_visit).trim()
            : null,

        image1 && String(image1).trim() ? String(image1).trim() : null,

        image2 && String(image2).trim() ? String(image2).trim() : null,

        image3 && String(image3).trim() ? String(image3).trim() : null,

        image4 && String(image4).trim() ? String(image4).trim() : null,

        image5 && String(image5).trim() ? String(image5).trim() : null,

        image6 && String(image6).trim() ? String(image6).trim() : null,

        activeStatus,
    ];

    db.query(sql, values, (error, result) => {
        if (error) {
            console.error("MYSQL ADD DESTINATION ERROR:", error);

            if (error.code === "ER_DUP_ENTRY") {
                return res.status(409).json({
                    message: "Destination slug already exists.",
                });
            }

            return res.status(500).json({
                message: "Failed to add destination",
                error: error.message,
                code: error.code,
            });
        }

        console.log("DESTINATION INSERTED SUCCESSFULLY");

        console.log("NEW DESTINATION ID:", result.insertId);

        res.status(201).json({
            message: "Destination added successfully",
            destination_id: result.insertId,
        });
    });
});

// =====================================================
// ADMIN - UPDATE DESTINATION
// =====================================================

app.put("/api/admin/destinations/:id", (req, res) => {
    const destinationId = req.params.id;

    console.log("UPDATE DESTINATION:", destinationId);

    const {
        slug,
        name,
        city,
        country,
        type,
        description,
        best_time,
        starting_price,
        transportation,
        places_to_visit,
        image1,
        image2,
        image3,
        image4,
        image5,
        image6,
        is_active,
    } = req.body;

    if (!slug || !String(slug).trim()) {
        return res.status(400).json({
            message: "Slug is required",
        });
    }

    if (!name || !String(name).trim()) {
        return res.status(400).json({
            message: "Destination name is required",
        });
    }

    if (!country || !String(country).trim()) {
        return res.status(400).json({
            message: "Country is required",
        });
    }

    let price = null;

    if (
        starting_price !== null &&
        starting_price !== undefined &&
        String(starting_price).trim() !== ""
    ) {
        const parsedPrice = Number(starting_price);

        if (!Number.isNaN(parsedPrice)) {
            price = parsedPrice;
        }
    }

    const activeStatus = Number(is_active) === 0 ? 0 : 1;

    const sql = `
            UPDATE destinations
            SET
                slug = ?,
                name = ?,
                city = ?,
                country = ?,
                type = ?,
                description = ?,
                best_time = ?,
                starting_price = ?,
                transportation = ?,
                places_to_visit = ?,
                image1 = ?,
                image2 = ?,
                image3 = ?,
                image4 = ?,
                image5 = ?,
                image6 = ?,
                is_active = ?
            WHERE destination_id = ?
        `;

    const values = [
        String(slug).trim(),

        String(name).trim(),

        city && String(city).trim() ? String(city).trim() : null,

        String(country).trim(),

        type && String(type).trim() ? String(type).trim() : null,

        description && String(description).trim()
            ? String(description).trim()
            : null,

        best_time && String(best_time).trim() ? String(best_time).trim() : null,

        price,

        transportation && String(transportation).trim()
            ? String(transportation).trim()
            : null,

        places_to_visit && String(places_to_visit).trim()
            ? String(places_to_visit).trim()
            : null,

        image1 && String(image1).trim() ? String(image1).trim() : null,

        image2 && String(image2).trim() ? String(image2).trim() : null,

        image3 && String(image3).trim() ? String(image3).trim() : null,

        image4 && String(image4).trim() ? String(image4).trim() : null,

        image5 && String(image5).trim() ? String(image5).trim() : null,

        image6 && String(image6).trim() ? String(image6).trim() : null,

        activeStatus,

        destinationId,
    ];

    db.query(sql, values, (error, result) => {
        if (error) {
            console.error("MYSQL UPDATE DESTINATION ERROR:", error);

            if (error.code === "ER_DUP_ENTRY") {
                return res.status(409).json({
                    message: "Destination slug already exists.",
                });
            }

            return res.status(500).json({
                message: "Failed to update destination",
                error: error.message,
                code: error.code,
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Destination not found",
            });
        }

        console.log("Destination updated successfully:", destinationId);

        res.json({
            message: "Destination updated successfully",
            destination_id: destinationId,
        });
    });
});

// =====================================================
// ADMIN - DELETE DESTINATION
// =====================================================

app.delete("/api/admin/destinations/:id", (req, res) => {
    const destinationId = req.params.id;

    console.log("DELETE DESTINATION:", destinationId);

    const sql = `
            DELETE FROM destinations
            WHERE destination_id = ?
        `;

    db.query(sql, [destinationId], (error, result) => {
        if (error) {
            console.error("MYSQL DELETE DESTINATION ERROR:", error);

            return res.status(500).json({
                message: "Failed to delete destination",
                error: error.message,
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Destination not found",
            });
        }

        console.log("Destination deleted:", destinationId);

        res.json({
            message: "Destination deleted successfully",
        });
    });
});

// =====================================================
// USER - GET SINGLE DESTINATION
// ACTIVE ONLY
// =====================================================

app.get("/api/destinations/:slug", (req, res) => {
    const slug = req.params.slug;

    const sql = `
            SELECT
                d.destination_id,
                d.slug,
                d.name,
                d.city,
                d.country,
                d.type,
                d.description,
                d.best_time,
                d.starting_price,
                d.transportation,
                d.places_to_visit,

                d.image1,
                d.image2,
                d.image3,
                d.image4,
                d.image5,
                d.image6,

                p.package_id,
                p.package_code,
                p.package_name,
                p.category,
                p.duration_days,
                p.duration_nights,
                p.price AS package_price,
                p.hotel_name,
                p.hotel_rating,
                p.room_type,
                p.hotel_facilities,
                p.activities,
                p.places_to_visit AS package_places,
                p.famous_food,
                p.transportation AS package_transportation,
                p.meals,
                p.itinerary

            FROM destinations d

            LEFT JOIN packages p
                ON d.destination_id = p.destination_id
                AND p.is_active = 1

            WHERE d.slug = ?
            AND d.is_active = 1

            ORDER BY p.package_id ASC

            LIMIT 1
        `;

    db.query(sql, [slug], (error, results) => {
        if (error) {
            console.error("DESTINATION DETAILS ERROR:", error);

            return res.status(500).json({
                message: "Database error",
                error: error.message,
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: "Destination not found",
            });
        }

        const item = results[0];

        const destination = {
            destination_id: item.destination_id,

            slug: item.slug,

            name: item.name,

            city: item.city,

            country: item.country,

            type: parseArray(item.type),

            description: item.description,

            bestTime: item.best_time,

            price: item.starting_price,

            starting_price: item.starting_price,

            transportation: parseArray(item.transportation),

            placesToVisit: parseArray(item.places_to_visit),

            places_to_visit: parseArray(item.places_to_visit),

            image1: makeImageUrl(item.image1),

            image2: makeImageUrl(item.image2),

            image3: makeImageUrl(item.image3),

            image4: makeImageUrl(item.image4),

            image5: makeImageUrl(item.image5),

            image6: makeImageUrl(item.image6),

            images: [
                item.image1,
                item.image2,
                item.image3,
                item.image4,
                item.image5,
                item.image6,
            ]
                .map(makeImageUrl)
                .filter(Boolean),

            packageAvailable: !!item.package_code,

            packageId: item.package_id || null,

            packageCode: item.package_code || null,

            packageName: item.package_name || null,

            packageCategory: item.category || null,

            packagePrice: item.package_price || null,

            durationDays: item.duration_days || null,

            durationNights: item.duration_nights || null,

            hotelName: item.hotel_name || null,

            hotelRating: item.hotel_rating || null,

            roomType: item.room_type || null,

            hotelFacilities: parseArray(item.hotel_facilities),

            activities: parseArray(item.activities),

            packagePlaces: parseArray(item.package_places),

            famousFood: parseArray(item.famous_food),

            packageTransportation: parseArray(item.package_transportation),

            meals: parseArray(item.meals),

            itinerary: parseArray(item.itinerary),
        };

        console.log("DESTINATION DETAILS:", destination.name);

        res.json(destination);
    });
});

// =====================================================
// =====================================================
// PACKAGE APIs
// =====================================================
// =====================================================

// =====================================================
// GET ALL PACKAGES
// =====================================================

app.get("/api/packages", (req, res) => {
    const sql = `
            SELECT
                p.package_id,
                p.package_code,
                p.destination_id,

                d.name AS destination,
                d.city,
                d.country,

                p.package_name,
                p.category,
                p.duration_days,
                p.duration_nights,
                p.price,
                p.description,

                p.hotel_name,
                p.hotel_rating,
                p.room_type,
                p.hotel_facilities,

                p.activities,
                p.places_to_visit,
                p.famous_food,
                p.transportation,
                p.meals,
                p.itinerary,

                p.image1,
                p.image2,
                p.image3,
                p.image4,
                p.hotel_image,

                p.is_featured,
                p.is_active,
                p.created_at,
                p.updated_at

            FROM packages p

            LEFT JOIN destinations d
                ON p.destination_id = d.destination_id

            ORDER BY p.package_id DESC
        `;

    db.query(sql, (error, results) => {
        if (error) {
            console.error("GET PACKAGES ERROR:", error);

            return res.status(500).json({
                message: "Database error",
                error: error.message,
            });
        }

        const packages = results.map((item) => ({
            ...item,
            image1: makePackageImageUrl(item.package_code, item.image1),

            image2: makePackageImageUrl(item.package_code, item.image2),

            image3: makePackageImageUrl(item.package_code, item.image3),

            image4: makePackageImageUrl(item.package_code, item.image4),

            hotel_image: makePackageImageUrl(item.package_code, item.hotel_image),
        }));

        console.log(`PACKAGES: ${packages.length} packages found`);

        res.json(packages);
    });
});

// =====================================================
// ADMIN - GET ALL PACKAGES
// ACTIVE + INACTIVE
// =====================================================

app.get("/api/admin/packages", (req, res) => {
    const sql = `
            SELECT
                p.package_id,
                p.package_code,
                p.destination_id,
                p.package_name,
                p.category,
                p.duration_days,
                p.duration_nights,
                p.price,
                p.description,
                p.hotel_name,
                p.hotel_rating,
                p.room_type,
                p.hotel_facilities,
                p.activities,
                p.places_to_visit,
                p.famous_food,
                p.transportation,
                p.meals,
                p.itinerary,
                p.image1,
                p.image2,
                p.image3,
                p.image4,
                p.hotel_image,
                p.is_featured,
                p.is_active,
                p.created_at,
                p.updated_at,

                d.name AS destination,
                d.city,
                d.country

            FROM packages p

            LEFT JOIN destinations d
                ON p.destination_id = d.destination_id

            ORDER BY p.package_id ASC
        `;

    db.query(sql, (error, results) => {
        if (error) {
            console.error("ADMIN PACKAGES GET ERROR:", error);

            return res.status(500).json({
                message: "Failed to fetch packages",
                error: error.message,
                code: error.code,
            });
        }

        const packages = results.map((item) => ({
            ...item,
            image1: makePackageImageUrl(item.package_code, item.image1),

            image2: makePackageImageUrl(item.package_code, item.image2),

            image3: makePackageImageUrl(item.package_code, item.image3),

            image4: makePackageImageUrl(item.package_code, item.image4),

            hotel_image: makePackageImageUrl(item.package_code, item.hotel_image),
        }));

        console.log(`ADMIN: ${packages.length} total packages found`);

        res.json(packages);
    });
});

// =====================================================
// GET PACKAGES BY DESTINATION ID
// =====================================================
app.get("/api/packages/destination/:destinationId", (req, res) => {
    const destinationId = Number(req.params.destinationId);

    if (!destinationId || Number.isNaN(destinationId)) {
        return res.status(400).json({
            success: false,
            message: "Invalid destination ID",
        });
    }

    const sql = `
        SELECT *
        FROM packages
        WHERE destination_id = ?
        AND (is_active = 1 OR is_active IS NULL)
        ORDER BY is_featured DESC, package_id DESC
    `;

    db.query(sql, [destinationId], (err, results) => {
        if (err) {
            console.error("GET PACKAGES BY DESTINATION ERROR:", err);

            return res.status(500).json({
                success: false,
                message: "Unable to load packages",
                error: err.message,
            });
        }

        return res.json({
            success: true,
            data: results,
        });
    });
});

// =====================================================
// GET ONE PACKAGE BY PACKAGE CODE
// =====================================================

app.get("/api/packages/:packageCode", (req, res) => {
    const packageCode = req.params.packageCode;

    console.log("");
    console.log("==========================================");
    console.log("GET SINGLE PACKAGE");
    console.log("PACKAGE CODE:", packageCode);
    console.log("==========================================");

    const sql = `
            SELECT
                p.package_id,
                p.package_code,
                p.destination_id,

                d.name AS destination,
                d.city,
                d.country,

                p.package_name,
                p.category,
                p.duration_days,
                p.duration_nights,
                p.price,
                p.description,

                p.hotel_name,
                p.hotel_rating,
                p.room_type,
                p.hotel_facilities,

                p.activities,
                p.places_to_visit,
                p.famous_food,
                p.transportation,
                p.meals,
                p.itinerary,

                p.image1,
                p.image2,
                p.image3,
                p.image4,
                p.hotel_image,

                p.is_featured,
                p.is_active,
                p.created_at,
                p.updated_at

            FROM packages p

            LEFT JOIN destinations d
                ON p.destination_id = d.destination_id

            WHERE p.package_code = ?

            LIMIT 1
        `;

    db.query(sql, [packageCode], (error, results) => {
        if (error) {
            console.error("GET PACKAGE ERROR:", error);

            return res.status(500).json({
                message: "Database error",
                error: error.message,
            });
        }

        if (!results || results.length === 0) {
            console.error("PACKAGE NOT FOUND:", packageCode);

            return res.status(404).json({
                message: "Package not found",
            });
        }

        const packageData = {
            ...results[0],
            image1: makePackageImageUrl(results[0].package_code, results[0].image1),

            image2: makePackageImageUrl(results[0].package_code, results[0].image2),

            image3: makePackageImageUrl(results[0].package_code, results[0].image3),

            image4: makePackageImageUrl(results[0].package_code, results[0].image4),

            hotel_image: makePackageImageUrl(
                results[0].package_code,
                results[0].hotel_image,
            ),
        };

        console.log("PACKAGE NAME:", packageData.package_name);

        console.log("DESTINATION ID:", packageData.destination_id);

        console.log("DESTINATION:", packageData.destination);

        console.log("CITY:", packageData.city);

        console.log("COUNTRY:", packageData.country);

        console.log("IMAGE 1:", packageData.image1);

        console.log("IMAGE 2:", packageData.image2);

        console.log("IMAGE 3:", packageData.image3);

        console.log("IMAGE 4:", packageData.image4);

        console.log("HOTEL IMAGE:", packageData.hotel_image);

        console.log("==========================================");

        res.json(packageData);
    });
});

// =====================================================
// ADD PACKAGE
// =====================================================

app.post("/api/packages", (req, res) => {
    const {
        package_code,
        destination_id,
        package_name,
        category,
        duration_days,
        duration_nights,
        price,
        description,
        hotel_name,
        hotel_rating,
        room_type,
        hotel_facilities,
        activities,
        places_to_visit,
        famous_food,
        transportation,
        meals,
        itinerary,
        image1,
        image2,
        image3,
        image4,
        hotel_image,
        is_featured,
        is_active,
    } = req.body;

    if (
        !package_code ||
        !destination_id ||
        !package_name ||
        !category ||
        !duration_days ||
        duration_nights === undefined ||
        duration_nights === null ||
        price === undefined ||
        price === null
    ) {
        return res.status(400).json({
            message: "Please fill all required package fields.",
        });
    }

    const rating =
        hotel_rating === "" || hotel_rating === undefined || hotel_rating === null
            ? null
            : Number(hotel_rating);

    if (
        rating !== null &&
        (!Number.isFinite(rating) ||
            rating < 0 ||
            rating > 5 ||
            Math.round(rating * 2) / 2 !== rating)
    ) {
        return res.status(400).json({
            message: "Hotel rating must be between 0 and 5 using 0.5 steps.",
        });
    }

    const sql = `
            INSERT INTO packages (
                package_code,
                destination_id,
                package_name,
                category,
                duration_days,
                duration_nights,
                price,
                description,
                hotel_name,
                hotel_rating,
                room_type,
                hotel_facilities,
                activities,
                places_to_visit,
                famous_food,
                transportation,
                meals,
                itinerary,
                image1,
                image2,
                image3,
                image4,
                hotel_image,
                is_featured,
                is_active
            )
            VALUES (
                ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,
                ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,
                ?, ?, ?, ?, ?
            )
        `;

    const values = [
        package_code,

        destination_id,

        package_name,

        category,

        duration_days,

        duration_nights,

        price,

        description || null,

        hotel_name || null,

        rating,

        room_type || null,

        hotel_facilities || null,

        activities || null,

        places_to_visit || null,

        famous_food || null,

        transportation || null,

        meals || null,

        itinerary || null,

        image1 || null,

        image2 || null,

        image3 || null,

        image4 || null,

        hotel_image || null,

        Number(is_featured) === 1 ? 1 : 0,

        Number(is_active) === 0 ? 0 : 1,
    ];

    db.query(sql, values, (error, result) => {
        if (error) {
            console.error("ADD PACKAGE ERROR:", error);

            if (error.code === "ER_DUP_ENTRY") {
                return res.status(409).json({
                    message: "Package code already exists.",
                });
            }

            return res.status(500).json({
                message: "Unable to add package.",
                error: error.message,
            });
        }

        console.log("PACKAGE INSERTED:", result.insertId);

        res.status(201).json({
            message: "Package added successfully.",
            package_id: result.insertId,
        });
    });
});

// =====================================================
// UPDATE PACKAGE
// =====================================================

app.put("/api/packages/:packageId", (req, res) => {
    const packageId = req.params.packageId;

    const {
        package_code,
        destination_id,
        package_name,
        category,
        duration_days,
        duration_nights,
        price,
        description,
        hotel_name,
        hotel_rating,
        room_type,
        hotel_facilities,
        activities,
        places_to_visit,
        famous_food,
        transportation,
        meals,
        itinerary,
        image1,
        image2,
        image3,
        image4,
        hotel_image,
        is_featured,
        is_active,
    } = req.body;

    if (
        !package_code ||
        !destination_id ||
        !package_name ||
        !category ||
        !duration_days ||
        duration_nights === undefined ||
        duration_nights === null ||
        price === undefined ||
        price === null
    ) {
        return res.status(400).json({
            message: "Please fill all required package fields.",
        });
    }

    const rating =
        hotel_rating === "" || hotel_rating === undefined || hotel_rating === null
            ? null
            : Number(hotel_rating);

    if (
        rating !== null &&
        (!Number.isFinite(rating) ||
            rating < 0 ||
            rating > 5 ||
            Math.round(rating * 2) / 2 !== rating)
    ) {
        return res.status(400).json({
            message: "Hotel rating must be between 0 and 5 using 0.5 steps.",
        });
    }

    const sql = `
            UPDATE packages
            SET
                package_code = ?,
                destination_id = ?,
                package_name = ?,
                category = ?,
                duration_days = ?,
                duration_nights = ?,
                price = ?,
                description = ?,
                hotel_name = ?,
                hotel_rating = ?,
                room_type = ?,
                hotel_facilities = ?,
                activities = ?,
                places_to_visit = ?,
                famous_food = ?,
                transportation = ?,
                meals = ?,
                itinerary = ?,
                image1 = ?,
                image2 = ?,
                image3 = ?,
                image4 = ?,
                hotel_image = ?,
                is_featured = ?,
                is_active = ?
            WHERE package_id = ?
        `;

    const values = [
        package_code,

        destination_id,

        package_name,

        category,

        duration_days,

        duration_nights,

        price,

        description || null,

        hotel_name || null,

        rating,

        room_type || null,

        hotel_facilities || null,

        activities || null,

        places_to_visit || null,

        famous_food || null,

        transportation || null,

        meals || null,

        itinerary || null,

        image1 || null,

        image2 || null,

        image3 || null,

        image4 || null,

        hotel_image || null,

        Number(is_featured) === 1 ? 1 : 0,

        Number(is_active) === 0 ? 0 : 1,

        packageId,
    ];

    db.query(sql, values, (error, result) => {
        if (error) {
            console.error("UPDATE PACKAGE ERROR:", error);

            if (error.code === "ER_DUP_ENTRY") {
                return res.status(409).json({
                    message: "Package code already exists.",
                });
            }

            return res.status(500).json({
                message: "Unable to update package.",
                error: error.message,
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Package not found.",
            });
        }

        console.log("PACKAGE UPDATED:", packageId);

        res.json({
            message: "Package updated successfully.",
        });
    });
});

// =====================================================
// DELETE PACKAGE
// =====================================================

app.delete("/api/packages/:packageId", (req, res) => {
    const packageId = req.params.packageId;

    const sql = `
            DELETE FROM packages
            WHERE package_id = ?
        `;

    db.query(sql, [packageId], (error, result) => {
        if (error) {
            console.error("DELETE PACKAGE ERROR:", error);

            return res.status(500).json({
                message: "Unable to delete package.",
                error: error.message,
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Package not found.",
            });
        }

        console.log("PACKAGE DELETED:", packageId);

        res.json({
            message: "Package deleted successfully.",
        });
    });
});

// =====================================================
// GET USER PROFILE
// =====================================================

app.get("/api/profile/:id", (req, res) => {
    const userId = Number(req.params.id);

    if (!userId) {
        return res.status(400).json({
            success: false,
            message: "Invalid user ID",
        });
    }

    const sql = `
        SELECT
            user_id,
            fname,
            lname,
            email,
            phoneno,
            country,
            DOB,
            is_active
        FROM users
        WHERE user_id = ?
        LIMIT 1
    `;

    db.query(sql, [userId], (error, results) => {
        if (error) {
            console.error("PROFILE FETCH ERROR:", error);

            return res.status(500).json({
                success: false,
                message: error.message,
            });
        }

        if (!results || results.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User profile not found.",
            });
        }

        return res.json({
            success: true,
            user: results[0],
        });
    });
});

// =====================================================
// GET USER WISHLIST
// =====================================================

app.get("/api/wishlist/:user_id", (req, res) => {
    const userId = Number(req.params.user_id);

    if (!userId) {
        return res.status(400).json({
            success: false,
            message: "Invalid user ID",
        });
    }

    const sql = `
        SELECT
            w.wishlist_id,
            w.user_id,
            w.package_id,
            w.created_at,

            p.package_name,
            p.package_code,
            p.category,
            p.price,
            p.duration_days,
            p.duration_nights,
            p.image1 AS package_image,

            d.destination_id,
            d.name AS destination_name,
            d.city,
            d.country,
            d.image1 AS destination_image

        FROM wishlist w

        INNER JOIN packages p
            ON w.package_id = p.package_id

        LEFT JOIN destinations d
            ON p.destination_id = d.destination_id

        WHERE w.user_id = ?

        ORDER BY w.created_at DESC
    `;

    db.query(sql, [userId], (err, results) => {
        if (err) {
            console.error("GET WISHLIST ERROR:", err);

            return res.status(500).json({
                success: false,
                message: err.message,
            });
        }

        return res.status(200).json({
            success: true,
            data: results,
        });
    });
});

// =====================================================
// TOGGLE WISHLIST
// ADD / REMOVE WISHLIST
// =====================================================

app.post("/api/wishlist/toggle", (req, res) => {
    const userId = Number(req.body.user_id);
    const packageId = Number(req.body.package_id);

    console.log("====================================");
    console.log("WISHLIST TOGGLE");
    console.log("USER ID:", userId);
    console.log("PACKAGE ID:", packageId);
    console.log("====================================");

    // -------------------------------------------------
    // VALIDATION
    // -------------------------------------------------

    if (!userId || !packageId) {
        return res.status(400).json({
            success: false,
            message: "User ID and Package ID are required",
        });
    }

    // -------------------------------------------------
    // CHECK IF ALREADY EXISTS
    // -------------------------------------------------

    const checkSql = `
        SELECT wishlist_id
        FROM wishlist
        WHERE user_id = ?
        AND package_id = ?
        LIMIT 1
    `;

    db.query(checkSql, [userId, packageId], (checkError, results) => {
        if (checkError) {
            console.error("WISHLIST CHECK ERROR:", checkError);

            return res.status(500).json({
                success: false,
                message: checkError.message,
            });
        }

        // -------------------------------------------------
        // ALREADY EXISTS → REMOVE
        // -------------------------------------------------

        if (results.length > 0) {
            const wishlistId = results[0].wishlist_id;

            const deleteSql = `
                    DELETE FROM wishlist
                    WHERE wishlist_id = ?
                `;

            db.query(deleteSql, [wishlistId], (deleteError) => {
                if (deleteError) {
                    console.error("WISHLIST DELETE ERROR:", deleteError);

                    return res.status(500).json({
                        success: false,
                        message: deleteError.message,
                    });
                }

                console.log("WISHLIST REMOVED");

                return res.json({
                    success: true,
                    liked: false,
                    message: "Removed from wishlist",
                });
            });

            return;
        }

        // -------------------------------------------------
        // DOES NOT EXIST → ADD
        // -------------------------------------------------

        const insertSql = `
                INSERT INTO wishlist
                (
                    user_id,
                    package_id,
                    created_at
                )
                VALUES (?, ?, NOW())
            `;

        db.query(insertSql, [userId, packageId], (insertError, result) => {
            if (insertError) {
                console.error("WISHLIST INSERT ERROR:", insertError);

                return res.status(500).json({
                    success: false,
                    message: insertError.message,
                });
            }

            console.log("WISHLIST ADDED");

            return res.json({
                success: true,
                liked: true,
                wishlist_id: result.insertId,
                message: "Added to wishlist",
            });
        });
    });
});

// =====================================================
// GET ALL WISHLISTS - ADMIN
// =====================================================

app.get("/api/admin/wishlists", (req, res) => {
    const sql = `
        SELECT

            w.wishlist_id,
            w.user_id,
            w.package_id,
            w.created_at AS wishlist_created_at,

            CONCAT(u.fname, ' ', u.lname) AS full_name,

            u.email,
            u.Phoneno AS phone,

            p.package_name,
            p.package_code,
            p.category,
            p.price,
            p.duration_days,
            p.duration_nights,
            p.image1 AS package_image,

            d.destination_id,
            d.name AS destination_name,
            d.city,
            d.country,
            d.image1 AS destination_image

        FROM wishlist w

        LEFT JOIN users u
            ON w.user_id = u.user_id

        LEFT JOIN packages p
            ON w.package_id = p.package_id

        LEFT JOIN destinations d
            ON p.destination_id = d.destination_id

        ORDER BY w.wishlist_id DESC
    `;

    db.query(sql, (error, results) => {
        if (error) {
            console.error("GET ADMIN WISHLISTS ERROR:", error);

            return res.status(500).json({
                success: false,
                message: error.message,
            });
        }

        return res.json({
            success: true,
            data: results,
        });
    });
});

// =====================================================
// GET USER BOOKINGS
// =====================================================

app.get("/api/user-bookings/:userId", (req, res) => {
    const userId = Number(req.params.userId);

    if (!userId) {
        return res.status(400).json({
            success: false,
            message: "Invalid user ID",
        });
    }

    const sql = `
        SELECT

            b.id AS booking_id,
            b.user_id,
            b.package_id,
            b.travel_date,
            b.number_of_people,
            b.total_amount,
            b.booking_status,
            b.payment_status,
            b.created_at,
            b.updated_at,

            p.package_name,
            p.package_code,
            p.duration_days,
            p.duration_nights,
            p.price,
            p.image1 AS package_image,

            d.destination_id,
            d.name AS destination_name,
            d.city,
            d.country,
            d.image1 AS destination_image,

            bd.full_name,
            bd.email,
            bd.phone,
            bd.special_request

        FROM bookings b

        LEFT JOIN packages p
            ON b.package_id = p.package_id

        LEFT JOIN destinations d
            ON p.destination_id = d.destination_id

        LEFT JOIN booking_details bd
            ON b.id = bd.booking_id

        WHERE b.user_id = ?

        ORDER BY b.id DESC
    `;

    db.query(sql, [userId], (error, results) => {
        if (error) {
            console.error("GET USER BOOKINGS ERROR:", error);

            return res.status(500).json({
                success: false,
                message: error.message,
            });
        }

        return res.json({
            success: true,
            data: results,
        });
    });
});

// =====================================================
// GET BOOKING USERS FOR ADMIN DROPDOWN
// =====================================================

app.get("/api/booking-users", (req, res) => {
    const sql = `
        SELECT

            user_id,

            fname,
            lname,

            CONCAT(
                fname,
                ' ',
                lname
            ) AS full_name,

            email,

            Phoneno AS phone

        FROM users

        ORDER BY fname ASC
    `;

    db.query(sql, (error, results) => {
        if (error) {
            return res.status(500).json({
                success: false,
                message: error.message,
            });
        }

        return res.json({
            success: true,
            data: results,
        });
    });
});

// =====================================================
// GET BOOKING PACKAGES FOR ADMIN DROPDOWN
// =====================================================

app.get("/api/booking-packages", (req, res) => {
    const sql = `
        SELECT

            package_id,
            package_name,
            package_code,
            price,
            destination_id

        FROM packages

        WHERE is_active = 1

        ORDER BY package_name ASC
    `;

    db.query(sql, (error, results) => {
        if (error) {
            return res.status(500).json({
                success: false,
                message: error.message,
            });
        }

        return res.json({
            success: true,
            data: results,
        });
    });
});

// =====================================================
// BOOKING ROUTES
// IMPORTANT:
// All booking CRUD operations are inside:
// routes/bookingroutes.js
// =====================================================

app.use("/api/bookings", bookingRoutes);

// =====================================================
// COMPLETE PAYMENT
// =====================================================
// =====================================================
// COMPLETE PAYMENT
// =====================================================

app.patch("/api/bookings/:id/payment", (req, res) => {
    const bookingId = Number(req.params.id);

    const { payment_status, booking_status, payment_method } = req.body;

    console.log("====================================");
    console.log("PAYMENT REQUEST");
    console.log("BOOKING ID:", bookingId);
    console.log("DATA:", req.body);
    console.log("====================================");

    if (!bookingId) {
        return res.status(400).json({
            success: false,
            message: "Invalid booking ID",
        });
    }

    // ===============================================
    // GET BOOKING INFORMATION
    // ===============================================

    const getBookingSql = `
        SELECT *
        FROM bookings
        WHERE id = ?
    `;

    db.query(getBookingSql, [bookingId], (bookingError, bookingResult) => {
        if (bookingError) {
            console.error("GET BOOKING ERROR:", bookingError);

            return res.status(500).json({
                success: false,
                message: bookingError.message,
            });
        }

        if (bookingResult.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Booking not found",
            });
        }

        const booking = bookingResult[0];

        // ===============================================
        // CHECK BOOKING PAYMENT STATUS
        // ===============================================

        if (String(booking.payment_status || "").toLowerCase() === "paid") {
            return res.status(400).json({
                success: false,
                alreadyPaid: true,
                message: "This booking has already been paid.",
            });
        }

        // ===============================================
        // CHECK EXISTING PAYMENT
        // ===============================================

        const checkPaymentSql = `
                SELECT
                    payment_id,
                    payment_status
                FROM payments
                WHERE booking_id = ?
                LIMIT 1
            `;

        db.query(checkPaymentSql, [bookingId], (checkError, paymentResult) => {
            if (checkError) {
                console.error("CHECK PAYMENT ERROR:", checkError);

                return res.status(500).json({
                    success: false,
                    message: checkError.message,
                });
            }

            // ===========================================
            // PAYMENT ALREADY PAID
            // ===========================================

            if (
                paymentResult.length > 0 &&
                String(paymentResult[0].payment_status || "").toLowerCase() === "paid"
            ) {
                return res.status(400).json({
                    success: false,
                    alreadyPaid: true,
                    message: "Payment for this booking has already been completed.",
                });
            }

            // ===============================================
            // TRANSACTION ID
            // ===============================================

            const transactionId = "AVIORA-" + Date.now() + "-" + bookingId;

            // ===============================================
            // UPDATE BOOKING
            // ===============================================

            const updateBookingSql = `
                        UPDATE bookings
                        SET
                            payment_status = 'Paid',
                            booking_status = 'Confirmed',
                            updated_at = NOW()
                        WHERE id = ?
                    `;

            db.query(updateBookingSql, [bookingId], (updateError) => {
                if (updateError) {
                    console.error("BOOKING UPDATE ERROR:", updateError);

                    return res.status(500).json({
                        success: false,
                        message: updateError.message,
                    });
                }

                // ===============================================
                // IF PAYMENT RECORD EXISTS
                // CHANGE PENDING → PAID
                // ===============================================

                if (paymentResult.length > 0) {
                    const paymentId = paymentResult[0].payment_id;

                    const updatePaymentSql = `
                                    UPDATE payments
                                    SET
                                        amount = ?,
                                        payment_method = ?,
                                        payment_status = 'Paid',
                                        transaction_id = ?,
                                        paid_at = NOW()
                                    WHERE payment_id = ?
                                `;

                    db.query(
                        updatePaymentSql,
                        [
                            booking.total_amount,
                            payment_method || "Card",
                            transactionId,
                            paymentId,
                        ],
                        (paymentError) => {
                            if (paymentError) {
                                console.error("PAYMENT UPDATE ERROR:", paymentError);

                                return res.status(500).json({
                                    success: false,
                                    message: paymentError.message,
                                });
                            }

                            console.log("PENDING PAYMENT UPDATED TO PAID");

                            return res.status(200).json({
                                success: true,

                                message: "Payment completed successfully!",

                                payment_id: paymentId,

                                transaction_id: transactionId,

                                booking_id: bookingId,

                                payment_status: "Paid",

                                booking_status: "Confirmed",
                            });
                        },
                    );

                    return;
                }

                // ===============================================
                // NO PAYMENT RECORD EXISTS
                // CREATE PAID PAYMENT
                // ===============================================

                const insertPaymentSql = `
                                INSERT INTO payments (
                                    booking_id,
                                    user_id,
                                    amount,
                                    payment_method,
                                    payment_status,
                                    transaction_id,
                                    paid_at
                                )
                                VALUES (?, ?, ?, ?, ?, ?, NOW())
                            `;

                db.query(
                    insertPaymentSql,
                    [
                        bookingId,
                        booking.user_id,
                        booking.total_amount,
                        payment_method || "Card",
                        "Paid",
                        transactionId,
                    ],
                    (paymentError, paymentResult) => {
                        if (paymentError) {
                            console.error("PAYMENT INSERT ERROR:", paymentError);

                            // MySQL duplicate protection
                            if (paymentError.code === "ER_DUP_ENTRY") {
                                return res.status(400).json({
                                    success: false,
                                    alreadyPaid: true,
                                    message: "Payment for this booking already exists.",
                                });
                            }

                            return res.status(500).json({
                                success: false,
                                message: paymentError.message,
                            });
                        }

                        console.log("PAYMENT SAVED SUCCESSFULLY");

                        return res.status(200).json({
                            success: true,

                            message: "Payment completed successfully!",

                            payment_id: paymentResult.insertId,

                            transaction_id: transactionId,

                            booking_id: bookingId,

                            payment_status: "Paid",

                            booking_status: "Confirmed",
                        });
                    },
                );
            });
        });
    });
});

// =====================================================
// ADMIN - GET ALL PAYMENTS
// =====================================================
app.get("/api/admin/payments", (req, res) => {
    const sql = `
        SELECT
            pay.payment_id,
            pay.booking_id,
            pay.user_id,
            pay.amount,
            pay.payment_method,
            pay.payment_status,
            pay.transaction_id,
            pay.paid_at,
            pay.created_at,

            b.travel_date,
            b.number_of_people,
            b.total_amount AS booking_total_amount,
            b.booking_status,
            b.payment_status AS booking_payment_status,

            /* PACKAGE INFORMATION */
            p.package_name,
            p.package_code,
            p.price AS package_price,

            /* DESTINATION INFORMATION */
            d.name AS destination_name,
            d.slug AS destination_slug,

            /* CUSTOMER INFORMATION */
            CONCAT(
                COALESCE(u.fname, ''),
                ' ',
                COALESCE(u.lname, '')
            ) AS full_name,

            u.email,
            u.Phoneno AS phone

        FROM payments pay

        LEFT JOIN bookings b
            ON pay.booking_id = b.id

        LEFT JOIN packages p
            ON b.package_id = p.package_id

        LEFT JOIN destinations d
            ON b.destination_id = d.destination_id

        LEFT JOIN users u
            ON pay.user_id = u.user_id

        ORDER BY pay.payment_id DESC
    `;

    db.query(sql, (error, results) => {
        if (error) {
            console.error("ADMIN PAYMENT FETCH ERROR:", error);

            return res.status(500).json({
                success: false,
                message: error.message,
            });
        }

        console.log("=================================");
        console.log("PAYMENTS FOUND:", results.length);
        console.log("PAYMENT DATA:", results);
        console.log("=================================");

        return res.status(200).json({
            success: true,
            data: results,
        });
    });
});

// =====================================================
// GET USER BOOKING HISTORY
// =====================================================

// =====================================================
// =====================================================
// GET BOOKINGS FOR LOGGED-IN USER
// =====================================================
app.get("/api/bookings/user/:userId", (req, res) => {
    const userId = Number(req.params.userId);

    if (!userId) {
        return res.status(400).json({
            success: false,
            message: "Invalid user ID",
        });
    }

    const sql = `
        SELECT

            b.id AS booking_id,

            b.user_id,
            b.package_id,
            b.destination_id,

            b.travel_date,
            b.number_of_people,
            b.total_amount,

            b.booking_status,
            b.payment_status,

            b.created_at,
            b.updated_at,


            /* PACKAGE DETAILS */

            p.package_name,
            p.package_code,
            p.duration_days,
            p.duration_nights,
            p.price,


            /* DESTINATION DETAILS */

            d.name AS destination_name,
            d.slug AS destination_slug,
            d.city,
            d.country


        FROM bookings b


        LEFT JOIN packages p
            ON b.package_id = p.package_id


        LEFT JOIN destinations d
            ON b.destination_id = d.destination_id


        WHERE b.user_id = ?


        ORDER BY b.created_at DESC
    `;

    db.query(sql, [userId], (err, results) => {
        if (err) {
            console.error("GET USER BOOKINGS ERROR:", err);

            return res.status(500).json({
                success: false,
                message: err.message,
            });
        }

        return res.status(200).json({
            success: true,
            data: results,
        });
    });
});

// =====================================================
// CREATE PENDING PAYMENT
// =====================================================

app.post("/api/bookings/:id/payment/pending", (req, res) => {
    const bookingId = req.params.id;

    console.log("====================================");
    console.log("CREATE PENDING PAYMENT");
    console.log("BOOKING ID:", bookingId);
    console.log("====================================");

    // ===============================================
    // GET BOOKING
    // ===============================================

    const getBookingSql = `
        SELECT *
        FROM bookings
        WHERE id = ?
    `;

    db.query(getBookingSql, [bookingId], (bookingError, bookingResult) => {
        if (bookingError) {
            console.error("GET BOOKING ERROR:", bookingError);

            return res.status(500).json({
                success: false,
                message: bookingError.message,
            });
        }

        if (bookingResult.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Booking not found",
            });
        }

        const booking = bookingResult[0];

        // ===============================================
        // CHECK IF PAYMENT ALREADY EXISTS
        // ===============================================
        const checkPaymentSql = `
    SELECT
        payment_id,
        payment_status
    FROM payments
    WHERE booking_id = ?
    LIMIT 1
`;

        db.query(checkPaymentSql, [bookingId], (checkError, paymentResult) => {
            if (checkError) {
                console.error("CHECK PAYMENT ERROR:", checkError);

                return res.status(500).json({
                    success: false,
                    message: checkError.message,
                });
            }

            // ===========================================
            // PAYMENT ALREADY EXISTS
            // ===========================================

            if (paymentResult.length > 0) {

                const existingPayment =
                    paymentResult[0];


                // ===========================================
                // PAYMENT ALREADY COMPLETED
                // ===========================================

                if (
                    String(existingPayment.payment_status || "")
                        .toLowerCase() === "paid"
                ) {

                    return res.status(400).json({

                        success: false,

                        alreadyPaid: true,

                        message:
                            "This booking has already been paid."

                    });

                }


                // ===========================================
                // PENDING PAYMENT ALREADY EXISTS
                // ===========================================

                return res.status(200).json({

                    success: true,

                    message:
                        "Pending payment already exists",

                    payment_id:
                        existingPayment.payment_id,

                    booking_id:
                        bookingId,

                    payment_status:
                        "Pending"

                });

            }
            // ===============================================
            // UPDATE BOOKING STATUS
            // ===============================================

            const updateBookingSql = `
                        UPDATE bookings
                        SET
                            payment_status = 'Pending',
                            booking_status = 'Pending',
                            updated_at = NOW()
                        WHERE id = ?
                    `;

            db.query(updateBookingSql, [bookingId], (updateError) => {
                if (updateError) {
                    console.error("BOOKING UPDATE ERROR:", updateError);

                    return res.status(500).json({
                        success: false,
                        message: updateError.message,
                    });
                }

                // ===============================================
                // CREATE PENDING PAYMENT
                // ===============================================

                const transactionId = "PENDING-" + Date.now() + "-" + bookingId;

                const insertPaymentSql = `
                                INSERT INTO payments (

                                    booking_id,
                                    user_id,
                                    amount,
                                    payment_method,
                                    payment_status,
                                    transaction_id,
                                    created_at

                                )

                                VALUES (?, ?, ?, ?, ?, ?, NOW())
                            `;

                db.query(
                    insertPaymentSql,

                    [
                        bookingId,

                        booking.user_id,

                        booking.total_amount,

                        "Pending Payment",

                        "Pending",

                        transactionId,
                    ],

                    (insertError, insertResult) => {
                        if (insertError) {
                            console.error("PENDING PAYMENT INSERT ERROR:", insertError);

                            return res.status(500).json({
                                success: false,
                                message: insertError.message,
                            });
                        }

                        console.log("PENDING PAYMENT CREATED");

                        return res.status(201).json({
                            success: true,

                            message: "Payment marked as pending successfully",

                            payment_id: insertResult.insertId,

                            booking_id: bookingId,

                            amount: booking.total_amount,

                            payment_status: "Pending",

                            booking_status: "Pending",
                        });
                    },
                );
            });
        });
    });
});

// =====================================================
// ADMIN DASHBOARD STATISTICS
// =====================================================

app.get("/api/admin/dashboard-stats", (req, res) => {
    const sql = `
        SELECT
            (SELECT COUNT(*) FROM users) AS total_users,
            (SELECT COUNT(*) FROM destinations) AS total_destinations,
            (SELECT COUNT(*) FROM packages) AS total_packages,
            (SELECT COUNT(*) FROM bookings) AS total_bookings,

            (SELECT COUNT(*)
             FROM bookings
             WHERE booking_status = 'Confirmed') AS confirmed_bookings,

            (SELECT COUNT(*)
             FROM bookings
             WHERE booking_status = 'Pending') AS pending_bookings,

            (SELECT COUNT(*)
             FROM bookings
             WHERE booking_status = 'Cancelled') AS cancelled_bookings,
             
(SELECT COALESCE(SUM(amount), 0)
 FROM payments
 WHERE LOWER(payment_status) = 'paid') AS total_revenue
    `;

    db.query(sql, (err, result) => {
        if (err) {
            console.error("Dashboard statistics error:", err);

            return res.status(500).json({
                success: false,
                message: "Failed to fetch dashboard statistics",
            });
        }

        const stats = result[0];

        res.json({
            success: true,

            stats: {
                totalUsers: Number(stats.total_users),
                totalDestinations: Number(stats.total_destinations),
                totalPackages: Number(stats.total_packages),
                totalBookings: Number(stats.total_bookings),

                confirmedBookings: Number(stats.confirmed_bookings),
                pendingBookings: Number(stats.pending_bookings),
                cancelledBookings: Number(stats.cancelled_bookings),

                totalRevenue: Number(stats.total_revenue),
            },
        });
    });
});
// =====================================================
// START SERVER
// =====================================================

app.listen(PORT, () => {
    console.log("");
    console.log("==========================================");

    console.log(`AVIORA SERVER RUNNING ON PORT ${PORT}`);

    console.log("==========================================");

    console.log(`http://localhost:${PORT}`);

    console.log("Destination images:");

    console.log(`http://localhost:${PORT}/explore_img/`);

    console.log("Package images:");

    console.log(`http://localhost:${PORT}/package_img/`);

    console.log("==========================================");
});
