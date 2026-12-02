const express = require("express");
const router = express.Router();
const db = require("../db");


// =====================================================
// GET ALL BOOKINGS - ADMIN
// =====================================================

router.get("/", (req, res) => {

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


            CONCAT(
                u.fname,
                ' ',
                u.lname
            ) AS user_name,


            COALESCE(
                bd.full_name,
                CONCAT(
                    u.fname,
                    ' ',
                    u.lname
                )
            ) AS full_name,


            COALESCE(
                bd.email,
                u.email
            ) AS email,


            COALESCE(
                bd.phone,
                u.Phoneno
            ) AS phone,


            bd.special_request,


            p.package_name,

            p.package_code,

            p.price,


            d.name AS destination_name,

            d.city,

            d.country


        FROM bookings b


        LEFT JOIN users u
            ON b.user_id = u.user_id


        LEFT JOIN booking_details bd
            ON b.id = bd.booking_id


        LEFT JOIN packages p
            ON b.package_id = p.package_id


        LEFT JOIN destinations d
            ON d.destination_id =
            COALESCE(
                b.destination_id,
                p.destination_id
            )


        ORDER BY b.id DESC
    `;


    db.query(sql, (error, results) => {

        if (error) {

            console.error(
                "GET BOOKINGS ERROR:",
                error
            );

            return res.status(500).json({
                success: false,
                message: error.message
            });

        }


        return res.json({
            success: true,
            data: results
        });

    });

});


// =====================================================
// GET SINGLE BOOKING
// =====================================================

router.get("/:id", (req, res) => {

    const bookingId = Number(req.params.id);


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


            CONCAT(
                u.fname,
                ' ',
                u.lname
            ) AS user_name,


            COALESCE(
                bd.full_name,
                CONCAT(
                    u.fname,
                    ' ',
                    u.lname
                )
            ) AS full_name,


            COALESCE(
                bd.email,
                u.email
            ) AS email,


            COALESCE(
                bd.phone,
                u.Phoneno
            ) AS phone,


            bd.special_request,


            p.package_name,

            p.package_code,

            p.price,


            d.name AS destination_name,

            d.city,

            d.country


        FROM bookings b


        LEFT JOIN users u
            ON b.user_id = u.user_id


        LEFT JOIN booking_details bd
            ON b.id = bd.booking_id


        LEFT JOIN packages p
            ON b.package_id = p.package_id


        LEFT JOIN destinations d
            ON d.destination_id =
            COALESCE(
                b.destination_id,
                p.destination_id
            )


        WHERE b.id = ?


        LIMIT 1
    `;


    db.query(
        sql,
        [bookingId],
        (error, results) => {

            if (error) {

                console.error(
                    "GET SINGLE BOOKING ERROR:",
                    error
                );

                return res.status(500).json({
                    success: false,
                    message: error.message
                });

            }


            if (results.length === 0) {

                return res.status(404).json({
                    success: false,
                    message: "Booking not found."
                });

            }


            return res.json({
                success: true,
                data: results[0]
            });

        }
    );

});


// =====================================================
// CREATE BOOKING
// PACKAGE OR DIRECT DESTINATION
// =====================================================

router.post("/", (req, res) => {

    console.log(
        "CREATE BOOKING:",
        req.body
    );


    const {

        user_id,

        full_name,

        email,

        phone,


        package_id,

        destination_id,


        travel_date,

        number_of_people,

        total_amount,


        booking_status,

        payment_status,


        special_request

    } = req.body;


    // =================================================
    // VALIDATION
    // =================================================

    if (
        !package_id &&
        !destination_id
    ) {

        return res.status(400).json({
            success: false,
            message:
                "Please select a package or destination."
        });

    }


    if (
        !travel_date ||
        !number_of_people ||
        !total_amount
    ) {

        return res.status(400).json({
            success: false,
            message:
                "Required booking information is missing."
        });

    }


    // =================================================
    // FIND USER
    // =================================================

    const findUser = () => {


        // =============================================
        // FIND USING USER ID
        // =============================================

        if (user_id) {

            const sql = `
                SELECT id
                FROM users
                WHERE id = ?
                LIMIT 1
            `;


            db.query(
                sql,
                [Number(user_id)],
                (error, results) => {

                    if (error) {

                        return res.status(500).json({
                            success: false,
                            message: error.message
                        });

                    }


                    if (results.length === 0) {

                        return res.status(400).json({
                            success: false,
                            message: "User not found."
                        });

                    }


                    createBooking(
                        results[0].id
                    );

                }
            );


            return;

        }


        // =============================================
        // FIND USING EMAIL
        // =============================================

        if (email) {

            const sql = `
                SELECT id
                FROM users
                WHERE email = ?
                LIMIT 1
            `;


            db.query(
                sql,
                [email],
                (error, results) => {

                    if (error) {

                        return res.status(500).json({
                            success: false,
                            message: error.message
                        });

                    }


                    if (results.length === 0) {

                        return res.status(400).json({
                            success: false,
                            message:
                                "No registered user found with this email."
                        });

                    }


                    createBooking(
                        results[0].id
                    );

                }
            );


            return;

        }


        return res.status(400).json({
            success: false,
            message:
                "User ID or email is required."
        });

    };


    // =================================================
    // CREATE BOOKING
    // =================================================

    const createBooking = (userId) => {

        const bookingSql = `
            INSERT INTO bookings
            (
                user_id,

                package_id,

                destination_id,

                travel_date,

                number_of_people,

                total_amount,

                booking_status,

                payment_status
            )

            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `;


        db.query(

            bookingSql,

            [

                Number(userId),


                package_id
                    ? Number(package_id)
                    : null,


                destination_id
                    ? Number(destination_id)
                    : null,


                travel_date,


                Number(number_of_people),


                Number(total_amount),


                booking_status || "Confirmed",


                payment_status || "Pending"

            ],


            (bookingError, bookingResult) => {

                if (bookingError) {

                    console.error(
                        "CREATE BOOKING ERROR:",
                        bookingError
                    );

                    return res.status(500).json({
                        success: false,
                        message: bookingError.message
                    });

                }


                const bookingId =
                    bookingResult.insertId;


                // =========================================
                // INSERT BOOKING DETAILS
                // =========================================

                const detailSql = `
                    INSERT INTO booking_details
                    (
                        booking_id,

                        full_name,

                        email,

                        phone,

                        special_request
                    )

                    VALUES (?, ?, ?, ?, ?)
                `;


                db.query(

                    detailSql,

                    [

                        bookingId,

                        full_name || null,

                        email || null,

                        phone || null,

                        special_request || null

                    ],


                    (detailError) => {

                        if (detailError) {

                            console.error(
                                "BOOKING DETAILS ERROR:",
                                detailError
                            );

                            return res.status(500).json({

                                success: false,

                                message:
                                    "Booking created but booking details could not be saved."

                            });

                        }


                        return res.status(201).json({

                            success: true,

                            message:
                                "Booking created successfully!",

                            booking_id:
                                bookingId

                        });

                    }

                );

            }

        );

    };


    findUser();

});


// =====================================================
// UPDATE BOOKING - ADMIN
// =====================================================

router.put("/:id", (req, res) => {

    const bookingId =
        Number(req.params.id);


    const {

        full_name,

        email,

        phone,


        package_id,

        destination_id,


        travel_date,

        number_of_people,

        total_amount,


        booking_status,

        payment_status,


        special_request

    } = req.body;


    // =================================================
    // VALIDATION
    // =================================================

    if (
        !package_id &&
        !destination_id
    ) {

        return res.status(400).json({
            success: false,
            message:
                "Package or destination is required."
        });

    }


    const bookingSql = `

        UPDATE bookings

        SET

            package_id = ?,

            destination_id = ?,

            travel_date = ?,

            number_of_people = ?,

            total_amount = ?,

            booking_status = ?,

            payment_status = ?

        WHERE id = ?

    `;


    db.query(

        bookingSql,

        [

            package_id
                ? Number(package_id)
                : null,


            destination_id
                ? Number(destination_id)
                : null,


            travel_date,


            Number(number_of_people),


            Number(total_amount),


            booking_status,


            payment_status,


            bookingId

        ],


        (bookingError, result) => {

            if (bookingError) {

                console.error(
                    "UPDATE BOOKING ERROR:",
                    bookingError
                );

                return res.status(500).json({
                    success: false,
                    message: bookingError.message
                });

            }


            if (result.affectedRows === 0) {

                return res.status(404).json({
                    success: false,
                    message: "Booking not found."
                });

            }


            // =========================================
            // CHECK BOOKING DETAILS
            // =========================================

            const checkDetailSql = `
                SELECT booking_id
                FROM booking_details
                WHERE booking_id = ?
                LIMIT 1
            `;


            db.query(

                checkDetailSql,

                [bookingId],


                (checkError, details) => {

                    if (checkError) {

                        return res.status(500).json({
                            success: false,
                            message: checkError.message
                        });

                    }


                    // =====================================
                    // UPDATE DETAILS
                    // =====================================

                    if (details.length > 0) {

                        const updateDetailSql = `

                            UPDATE booking_details

                            SET

                                full_name = ?,

                                email = ?,

                                phone = ?,

                                special_request = ?

                            WHERE booking_id = ?

                        `;


                        db.query(

                            updateDetailSql,

                            [

                                full_name,

                                email,

                                phone,

                                special_request,

                                bookingId

                            ],


                            (detailError) => {

                                if (detailError) {

                                    return res.status(500).json({
                                        success: false,
                                        message:
                                            detailError.message
                                    });

                                }


                                return res.json({
                                    success: true,
                                    message:
                                        "Booking updated successfully."
                                });

                            }

                        );

                    } else {


                        // =================================
                        // CREATE DETAILS
                        // =================================

                        const insertDetailSql = `

                            INSERT INTO booking_details
                            (
                                booking_id,

                                full_name,

                                email,

                                phone,

                                special_request
                            )

                            VALUES (?, ?, ?, ?, ?)

                        `;


                        db.query(

                            insertDetailSql,

                            [

                                bookingId,

                                full_name,

                                email,

                                phone,

                                special_request

                            ],


                            (insertError) => {

                                if (insertError) {

                                    return res.status(500).json({
                                        success: false,
                                        message:
                                            insertError.message
                                    });

                                }


                                return res.json({
                                    success: true,
                                    message:
                                        "Booking updated successfully."
                                });

                            }

                        );

                    }

                }

            );

        }

    );

});


// =====================================================
// DELETE BOOKING - ADMIN
// =====================================================

router.delete("/:id", (req, res) => {

    const bookingId =
        Number(req.params.id);


    // DELETE BOOKING DETAILS FIRST

    const detailSql = `
        DELETE FROM booking_details
        WHERE booking_id = ?
    `;


    db.query(

        detailSql,

        [bookingId],


        (detailError) => {

            if (detailError) {

                console.error(
                    "DELETE DETAILS ERROR:",
                    detailError
                );

                return res.status(500).json({
                    success: false,
                    message: detailError.message
                });

            }


            // DELETE MAIN BOOKING

            const bookingSql = `
                DELETE FROM bookings
                WHERE id = ?
            `;


            db.query(

                bookingSql,

                [bookingId],


                (bookingError, result) => {

                    if (bookingError) {

                        console.error(
                            "DELETE BOOKING ERROR:",
                            bookingError
                        );

                        return res.status(500).json({
                            success: false,
                            message:
                                bookingError.message
                        });

                    }


                    if (result.affectedRows === 0) {

                        return res.status(404).json({
                            success: false,
                            message:
                                "Booking not found."
                        });

                    }


                    return res.json({
                        success: true,
                        message:
                            "Booking deleted successfully."
                    });

                }

            );

        }

    );

});


module.exports = router;