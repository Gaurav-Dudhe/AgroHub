import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';
import { URL } from '../../config';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import { validEmail, validPassword } from '../../RegEx';

const Signup = () => {
  const [roles, setRoles] = useState([]);
  const [userName, setName] = useState('');
  const [userEmail, setEmail] = useState('');
  const [userPassword, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [userContactNo, setContactNo] = useState('');
  const [userRole, setRole] = useState('');
  const [userAadharNo, setAadharNo] = useState('');
  const [profileImg, setProfileImg] = useState('');

  const navigate = useNavigate();

  // Fetch all roles on load
  useEffect(() => {
    axios.get(`${URL}/agri-mart/roles`)
      .then((response) => {
        setRoles(response.data);
      })
      .catch(() => {
        toast.error('Failed to fetch roles');
      });
  }, []);

  const signupUser = () => {
    // === VALIDATION ===
    if (userName.trim() === '') {
      toast.error('Please enter full name');
      return;
    }

    if (!validEmail.test(userEmail)) {
      toast.error('Please enter a valid email');
      return;
    }

    if (!validPassword.test(userPassword)) {
      toast.error('Password must be 8-20 characters');
      return;
    }

    if (userPassword !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (!userContactNo.trim()) {
      toast.error('Please enter contact number');
      return;
    }

    if (!userAadharNo.trim()) {
      toast.error('Please enter Aadhar number');
      return;
    }

    if (!userRole) {
      toast.error('Please select a role');
      return;
    }

    const body = {
      userName,
      userEmail,
      userPassword,
      userRole,
      profileImg,
      userContactNo,
      userAadharNo
    };

  axios.post(`${URL}/agri-mart/users/sign-up`, body)
      .then((response) => {
        const result = response.data;
        console.log(result);

        if (result && result.status === "success") {
          const userId = result.data && result.data.userId;
          if (userId) {
            sessionStorage.setItem('userId', userId);
          }

          // Upload image
          if (profileImg && userId) {
            const formData = new FormData();
            formData.append('file', profileImg);

            const headers = {
              'Accept': 'application/json',
              'Content-Type': 'multipart/form-data'
            };

            axios.post(`${URL}/upload/file/user/${userId}`, formData, { headers })
              .then((uploadRes) => {
                console.log('Upload result:', uploadRes.data);
              })
              .catch(() => {
                toast.warning('User registered, but image upload failed');
              });
          }

          toast.success('Account created successfully');
          navigate('/signin');
        } else {
          toast.error('User creation failed');
        }
      })
      .catch(() => {
        toast.error('User already exists or server error');
      });
  };

  return (
    <div className="container-xxl p-0">
      <div className="row pb-5 pt-5">
        <div className="container">
          <div className="bg-image" id="bg-image-signup">
            <div className="row" id='container'>
              <div className="col-sm-2" />
              <div className="col-sm-8 mt-3" id="signupForm">
                <div className="form">
                  <h3 className="text-center m-3 text-danger fw-bold">Create Account</h3>

                  <div className="row mb-3">
                    <div className="col">
                      <label className="fw-bold">Full Name <i className='text-danger'>*</i></label>
                      <input type="text" className="form-control" placeholder='Enter full name'
                        onChange={(e) => setName(e.target.value)} />
                    </div>
                  </div>

                  <div className="form-group mb-3">
                    <label className="fw-bold">Profile Image</label>
                    <input type="file" className="form-control-file" onChange={(e) => setProfileImg(e.target.files[0])} />
                  </div>

                  <div className="mb-3">
                    <label className="fw-bold">Email <i className='text-danger'>*</i></label>
                    <input type="email" className="form-control" placeholder='Enter email'
                      onChange={(e) => setEmail(e.target.value)} />
                  </div>

                  <div className="mb-3">
                    <label className="fw-bold">Contact Number <i className='text-danger'>*</i></label>
                    <input type="text" className="form-control" placeholder='Enter contact number'
                      onChange={(e) => setContactNo(e.target.value)} />
                  </div>

                  <div className="mb-3">
                    <label className="fw-bold">Aadhar Number <i className='text-danger'>*</i></label>
                    <input type="text" className="form-control" placeholder='Enter 12-digit Aadhar number'
                      onChange={(e) => setAadharNo(e.target.value)} />
                  </div>

                  <div className="mb-3">
                    <label className="fw-bold">Password <i className='text-danger'>*</i></label>
                    <input type="password" className="form-control" placeholder='Select a secure password'
                      onChange={(e) => setPassword(e.target.value)} />
                  </div>

                  <div className="mb-3">
                    <label className="fw-bold">Confirm Password <i className='text-danger'>*</i></label>
                    <input type="password" className="form-control" placeholder='Re-enter your password'
                      onChange={(e) => setConfirmPassword(e.target.value)} />
                  </div>

                  <div className="mb-3">
                    <label className="fw-bold">Role <i className='text-danger'>*</i></label>
                    <select className="form-select" onChange={(e) => setRole(e.target.value)}>
                      <option value="">Select option below</option>
                      {roles.map(({ role, roleId }) => (
                        <option key={roleId} value={roleId}>{role}</option>
                      ))}
                    </select>
                  </div>

                  <div className="mb-3 text-center">
                    <button onClick={signupUser} className="btn btn-success fw-bold">Create a new account</button>
                    <div className="mt-2">
                      Already have an account? <Link to="/signin" className="alert-link">Sign In Here</Link>
                    </div>
                  </div>

                </div>
              </div>
              <div className="col-sm-2" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
