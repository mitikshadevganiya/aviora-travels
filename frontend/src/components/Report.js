import React, { useEffect, useState } from "react";
import "./Report.css";

function Report() {

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("http://localhost:5000/users")
            .then((response) => response.json())
            .then((data) => {

                if (data.success) {
                    setUsers(data.users);
                } else {
                    console.log("Failed to fetch users");
                }

                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching users:", error);
                setLoading(false);
            });
    }, []);


    /* ================================
       USER COUNTS
    ================================= */

    const totalUsers = users.length;

    const activeUsers = users.filter(
        user => Number(user.is_active) === 1
    ).length;

    const inactiveUsers = totalUsers - activeUsers;


    /* ================================
       COUNTRY COUNT
    ================================= */

    const countryData = {};

    users.forEach((user) => {

        const country = user.country || "Unknown";

        if (countryData[country]) {
            countryData[country]++;
        } else {
            countryData[country] = 1;
        }

    });

    const countries = Object.entries(countryData)
        .sort((a, b) => b[1] - a[1]);


    /* ================================
       RECENT USERS
    ================================= */

    const recentUsers = [...users]
        .sort((a, b) => {

            const dateA = new Date(a.DOB);
            const dateB = new Date(b.DOB);

            return dateB - dateA;

        })
        .slice(0, 5);


    /* ================================
       LOADING
    ================================= */

    if (loading) {
        return (
            <div className="report-page">
                <div className="report-loading">
                    Loading Report...
                </div>
            </div>
        );
    }


    return (

        <div className="report-page">

            {/* =================================
                REPORT HEADER
            ================================= */}

            <div className="report-header">

                <div>
                    <span className="report-label">
                        AVIORA TRAVELS
                    </span>

                    <h1>Admin Report</h1>

                    <p>
                        Overview of registered users and account activity
                    </p>
                </div>

                <div className="report-date">
                    User Report
                </div>

            </div>


            {/* =================================
                SUMMARY CARDS
            ================================= */}

            <div className="report-summary">

                <div className="report-card">

                    <span className="report-card-label">
                        TOTAL USERS
                    </span>

                    <strong>
                        {totalUsers}
                    </strong>

                    <p>
                        Registered customers
                    </p>

                </div>


                <div className="report-card">

                    <span className="report-card-label">
                        ACTIVE USERS
                    </span>

                    <strong>
                        {activeUsers}
                    </strong>

                    <p>
                        Currently active
                    </p>

                </div>


                <div className="report-card">

                    <span className="report-card-label">
                        INACTIVE USERS
                    </span>

                    <strong>
                        {inactiveUsers}
                    </strong>

                    <p>
                        Currently inactive
                    </p>

                </div>


                <div className="report-card">

                    <span className="report-card-label">
                        COUNTRIES
                    </span>

                    <strong>
                        {countries.length}
                    </strong>

                    <p>
                        User locations
                    </p>

                </div>

            </div>


            {/* =================================
                GRAPHS
            ================================= */}

            <div className="report-graphs">


                {/* =================================
                    GRAPH 1
                ================================= */}

                <div className="report-box">

                    <div className="report-box-header">

                        <div>
                            <h2>User Status</h2>

                            <p>
                                Active and inactive user accounts
                            </p>
                        </div>

                    </div>


                    <div className="status-chart">

                        <div className="status-row">

                            <div className="status-info">

                                <span>
                                    Active Users
                                </span>

                                <strong>
                                    {activeUsers}
                                </strong>

                            </div>

                            <div className="bar-background">

                                <div
                                    className="active-bar"
                                    style={{
                                        width:
                                            totalUsers > 0
                                                ? `${(activeUsers / totalUsers) * 100}%`
                                                : "0%"
                                    }}
                                ></div>

                            </div>

                        </div>


                        <div className="status-row">

                            <div className="status-info">

                                <span>
                                    Inactive Users
                                </span>

                                <strong>
                                    {inactiveUsers}
                                </strong>

                            </div>

                            <div className="bar-background">

                                <div
                                    className="inactive-bar"
                                    style={{
                                        width:
                                            totalUsers > 0
                                                ? `${(inactiveUsers / totalUsers) * 100}%`
                                                : "0%"
                                    }}
                                ></div>

                            </div>

                        </div>

                    </div>

                </div>


                {/* =================================
                    GRAPH 2
                ================================= */}

                <div className="report-box">

                    <div className="report-box-header">

                        <div>

                            <h2>Users by Country</h2>

                            <p>
                                Distribution of registered users
                            </p>

                        </div>

                    </div>


                    <div className="country-chart">

                        {countries.map(([country, count]) => (

                            <div
                                className="country-row"
                                key={country}
                            >

                                <div className="country-info">

                                    <span>
                                        {country}
                                    </span>

                                    <strong>
                                        {count}
                                    </strong>

                                </div>


                                <div className="country-bar-bg">

                                    <div
                                        className="country-bar"
                                        style={{
                                            width:
                                                totalUsers > 0
                                                    ? `${(count / totalUsers) * 100}%`
                                                    : "0%"
                                        }}
                                    ></div>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            </div>


            {/* =================================
                REPORT CONTENT
            ================================= */}

            <div className="report-content">


                {/* USER STATUS ANALYSIS */}

                <div className="content-box">

                    <h2>User Status Analysis</h2>

                    <p>
                        The Aviora Travels system currently has{" "}
                        <strong>{totalUsers}</strong>{" "}
                        registered users. Out of these users,{" "}
                        <strong>{activeUsers}</strong>{" "}
                        accounts are active while{" "}
                        <strong>{inactiveUsers}</strong>{" "}
                        accounts are inactive.
                    </p>

                    <p>
                        Active accounts represent approximately{" "}
                        <strong>
                            {totalUsers > 0
                                ? Math.round(
                                    (activeUsers / totalUsers) * 100
                                )
                                : 0
                            }%
                        </strong>{" "}
                        of the registered users.
                    </p>

                </div>


                {/* COUNTRY ANALYSIS */}

                <div className="content-box">

                    <h2>Country-wise Analysis</h2>

                    <p>
                        Registered users are distributed across{" "}
                        <strong>{countries.length}</strong>{" "}
                        different countries.
                    </p>

                    {countries.length > 0 && (

                        <p>

                            The highest number of users are from{" "}

                            <strong>
                                {countries[0][0]}
                            </strong>{" "}

                            with{" "}

                            <strong>
                                {countries[0][1]}
                            </strong>{" "}
                            registered user
                            {countries[0][1] !== 1 ? "s" : ""}.

                        </p>

                    )}

                </div>

            </div>


            {/* =================================
                USER TABLE
            ================================= */}

            <div className="users-report">

                <div className="users-report-header">

                    <div>

                        <h2>Registered Users</h2>

                        <p>
                            User information from the database
                        </p>

                    </div>

                    <span>
                        {totalUsers} Users
                    </span>

                </div>


                <div className="table-wrapper">

                    <table>

                        <thead>

                            <tr>

                                <th>NAME</th>
                                <th>EMAIL</th>
                                <th>MOBILE</th>
                                <th>COUNTRY</th>
                                <th>DOB</th>
                                <th>STATUS</th>

                            </tr>

                        </thead>


                        <tbody>

                            {users.map((user, index) => (

                                <tr key={index}>

                                    <td>
                                        {user.fname} {user.lname}
                                    </td>

                                    <td>
                                        {user.email}
                                    </td>

                                    <td>
                                        {user.mobile}
                                    </td>

                                    <td>
                                        {user.country}
                                    </td>

                                    <td>
                                        {user.dob}
                                    </td>

                                    <td>

                                        <span
                                            className={
                                                Number(user.is_active) === 1
                                                    ? "status-active"
                                                    : "status-inactive"
                                            }
                                        >

                                            {Number(user.is_active) === 1
                                                ? "Active"
                                                : "Inactive"
                                            }

                                        </span>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );
}

export default Report;