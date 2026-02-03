// import * as React from 'react';
// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import styles from './Login.module.scss';
// // import { validateLogin } from '@/schemas/login.schema';

// const Login = () => {
//     const navigate = useNavigate();
//     const [formData, setFormData] = useState({ email: '', password: '' });
//     const [errors, setErrors] = useState<Record<string, string>>({});

//     const handleSubmit = (e: React.FormEvent) => {
//         e.preventDefault();
//         // const validationErrors = validateLogin({ email: formData.email });

//         //  if (Object.keys(validationErrors).length > 0) {
//         //     setErrors(validationErrors);
//         //     return;
//         // }

//         // Mock Login
//         localStorage.setItem('token', 'dummy-jwt-token');
//         navigate('/');
//     };

//     return (
//         <div className={styles.loginContainer}>
//             <div className={styles.card}>
//                 <h2 className={styles.title}>Admin Login</h2>
//                 <form onSubmit={handleSubmit}>
//                     <div className={styles.inputGroup}>
//                         <label htmlFor="email">Email</label>
//                         <input
//                             id="email"
//                             type="email"
//                             value={formData.email}
//                             onChange={(e) => setFormData({ ...formData, email: e.target.value })}
//                             placeholder="admin@example.com"
//                         />
//                         {errors.email && <span className={styles.error}>{errors.email}</span>}
//                     </div>

//                     <div className={styles.inputGroup}>
//                         <label htmlFor="password">Password</label>
//                         <input
//                             id="password"
//                             type="password"
//                             value={formData.password}
//                             onChange={(e) => setFormData({ ...formData, password: e.target.value })}
//                             placeholder="••••••••"
//                         />
//                     </div>

//                     <button type="submit" className={styles.button}>
//                         Sign In
//                     </button>

//                     <p className="mt-4 text-center text-sm text-gray-500">
//                         (Use any email to login)
//                     </p>
//                 </form>
//             </div>
//         </div>
//     );
// };

// export default Login;
