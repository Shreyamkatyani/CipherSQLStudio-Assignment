import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import Editor from '@monaco-editor/react';
import '../styles/pages/_assignment.scss';

const Assignment = () => {
    const { id } = useParams();
    const [assignment, setAssignment] = useState(null);
    const [code, setCode] = useState('');
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);
    const [hint, setHint] = useState(null);
    const [loading, setLoading] = useState(true);
    const [executing, setExecuting] = useState(false);
    const [hintLoading, setHintLoading] = useState(false);

    useEffect(() => {
        const fetchAssignment = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/assignments/${id}`);
                setAssignment(res.data);
                // Default code template
                setCode('-- Write your SQL query here\nSELECT * FROM ' + (res.data.tables[0]?.tableName || 'table_name') + ';');
            } catch (err) {
                console.error('Failed to load assignment', err);
            } finally {
                setLoading(false);
            }
        };
        fetchAssignment();
    }, [id]);

    const handleExecute = async () => {
        setExecuting(true);
        setResult(null);
        setError(null);
        try {
            const res = await axios.post('http://localhost:5000/api/assignments/execute', {
                query: code,
                assignmentId: id
            });
            setResult(res.data);
        } catch (err) {
            setError(err.response?.data?.error || 'Execution failed');
        } finally {
            setExecuting(false);
        }
    };

    const handleGetHint = async () => {
        setHintLoading(true);
        try {
            const res = await axios.post('http://localhost:5000/api/assignments/hint', {
                query: code,
                assignmentId: id,
                error: error
            });
            setHint(res.data.hint);
        } catch (err) {
            alert('Could not get hint at this time.');
        } finally {
            setHintLoading(false);
        }
    };

    if (loading) return <div className="loader">Loading Challenge...</div>;
    if (!assignment) return <div className="error">Assignment not found</div>;

    return (
        <div className="assignment-page">
            <div className="panel panel--left">
                <h2 className="panel__title">{assignment.title}</h2>
                <div className="panel__section">
                    <h3>Question</h3>
                    <p>{assignment.question}</p>
                </div>

                <div className="panel__section">
                    <h3>Schema & Sample Data</h3>
                    {assignment.tables.map((table) => (
                        <div key={table._id} className="schema-table">
                            <h4>Table: {table.tableName}</h4>
                            <div className="table-wrapper">
                                <table>
                                    <thead>
                                        <tr>{table.columns.map(c => <th key={c}>{c}</th>)}</tr>
                                    </thead>
                                    <tbody>
                                        {table.data.map((row, i) => (
                                            <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="panel panel--right">
                <div className="editor-container">
                    <Editor
                        height="40vh"
                        defaultLanguage="sql"
                        value={code}
                        onChange={(value) => setCode(value)}
                        theme="vs-dark"
                        options={{ minimap: { enabled: false }, fontSize: 14 }}
                    />
                </div>

                <div className="controls">
                    <button className="btn btn--primary" onClick={handleExecute} disabled={executing}>
                        {executing ? 'Running...' : 'Execute Query'}
                    </button>
                    <button className="btn btn--secondary" onClick={handleGetHint} disabled={hintLoading}>
                        {hintLoading ? 'Thinking...' : 'Get AI Hint'}
                    </button>
                </div>

                <div className="output-area">
                    {hint && (
                        <div className="hint-box">
                            <strong>💡 Hint:</strong> {hint}
                            <button className="close-hint" onClick={() => setHint(null)}>×</button>
                        </div>
                    )}

                    {error && <div className="error-box">Error: {error}</div>}

                    {result && (
                        <div className="results-table">
                            <h4>Expected Execution Result:</h4>
                            <div className="table-wrapper">
                                <table>
                                    <thead>
                                        <tr>{result.fields.map(f => <th key={f}>{f}</th>)}</tr>
                                    </thead>
                                    <tbody>
                                        {result.rows.map((row, i) => (
                                            <tr key={i}>
                                                {result.fields.map(f => <td key={f}>{row[f]}</td>)}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <p className="meta">Rows: {result.rowCount} | Time: {result.duration}ms</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Assignment;
