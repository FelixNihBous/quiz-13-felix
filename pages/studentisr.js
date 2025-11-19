import React from 'react';

const StudentISR = ({ students, lastUpdatedAt }) => {
    return (
        <div>
            <h1>Student Detail (Incremental Static Regeneration - ISR)</h1>

            <p>
                <strong>Last Updated At (Local Time):</strong> {lastUpdatedAt}
            </p>

            <p style={{ color: '#0070f3', fontWeight: 'bold' }}>
                This page automatically regenerates every 30 seconds.
            </p>
            <hr />

            <h2>Fetched Data (from JSONPlaceholder /users):</h2>
            {students && students.length > 0 ? (
                <ul>
                    {students.map((student) => (
                        <li key={student.id}>
                            <strong>ID: {student.id}</strong> | Name: {student.name} | Email: {student.email}
                        </li>
                    ))}
                </ul>
            ) : (
                <p>No student data found.</p>
            )}
        </div>
    );
};

export async function getStaticProps() {
    const API_URL = 'https://jsonplaceholder.typicode.com/users';

    const response = await fetch(API_URL);
    const students = await response.json();

    const now = new Date();
    const lastUpdatedAt = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    });

    return {
        props: {
            students,
            lastUpdatedAt,
        },
        revalidate: 30
    };
}

export default StudentISR;