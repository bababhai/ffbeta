import React, { useState } from 'react'
import {
  CButton,
  CCard,
  CCardBody,
  CCol,
  CContainer,
  CForm,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CRow,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilLockLocked, cilUser } from '@coreui/icons'

const Register = () => {
  // Remove TypeScript type annotation for useState (useState('email'))
  const [contactMethod, setContactMethod] = useState('email')

  return (
    <div className="bg-body-tertiary min-vh-100 d-flex flex-row align-items-center">
      <CContainer>
        <CRow className="justify-content-center">
          <CCol md={9} lg={7} xl={6}>
            <CCard className="mx-4">
              <CCardBody className="p-4">
                <CForm>
                  <h1>Register</h1>
                  <p className="text-body-secondary">Create your account</p>

                  <CInputGroup className="mb-3">
                    <CInputGroupText>
                      <CIcon icon={cilUser} />
                    </CInputGroupText>
                    <CFormInput placeholder="Name" autoComplete="username" />
                  </CInputGroup>

                  {/* Radio buttons for selecting contact method */}
                  <div className="mb-3 d-flex gap-4">
                    <label>
                      <input
                        type="radio"
                        name="contactMethod"
                        value="email"
                        checked={contactMethod === 'email'}
                        onChange={() => setContactMethod('email')}
                        className="me-2"
                      />
                      Email
                    </label>
                    <label>
                      <input
                        type="radio"
                        name="contactMethod"
                        value="mobile"
                        checked={contactMethod === 'mobile'}
                        onChange={() => setContactMethod('mobile')}
                        className="me-2"
                      />
                      Mobile
                    </label>
                  </div>

                  {/* Conditionally render email or mobile input */}
                  {contactMethod === 'email' && (
                    <CInputGroup className="mb-3">
                      <CInputGroupText>@</CInputGroupText>
                      <CFormInput
                        type="email"
                        placeholder="Email Address"
                        autoComplete="email"
                      />
                    </CInputGroup>
                  )}

                  {contactMethod === 'mobile' && (
                    <CInputGroup className="mb-3">
                      <CInputGroupText>
                        <span role="img" aria-label="mobile">📱</span>
                      </CInputGroupText>
                      <CFormInput
                        type="tel"
                        placeholder="Mobile Number"
                        autoComplete="tel"
                      />
                    </CInputGroup>
                  )}

                  <CInputGroup className="mb-3">
                    <CInputGroupText>
                      <CIcon icon={cilLockLocked} />
                    </CInputGroupText>
                    <CFormInput
                      type="password"
                      placeholder="Password"
                      autoComplete="new-password"
                    />
                  </CInputGroup>
                  <CInputGroup className="mb-4">
                    <CInputGroupText>
                      <CIcon icon={cilLockLocked} />
                    </CInputGroupText>
                    <CFormInput
                      type="password"
                      placeholder="Repeat password"
                      autoComplete="new-password"
                    />
                  </CInputGroup>
                  <div className="d-grid">
                    <CButton color="success">Create Account</CButton>
                  </div>
                </CForm>
              </CCardBody>
            </CCard>
          </CCol>
        </CRow>
      </CContainer>
    </div>
  )
}

export default Register