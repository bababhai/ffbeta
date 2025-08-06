import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  CButton,
  CCard,
  CCardBody,
  CCardGroup,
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

const Otp = () => {
  // State to toggle between email and phone login
  const [loginType, setLoginType] = useState('email')

  return (
    <div className="bg-body-tertiary min-vh-100 d-flex flex-row align-items-center">
      <CContainer>
        <CRow className="justify-content-center">
          <CCol md={6}>
            <CCardGroup>
              <CCard className="p-4">
                <CCardBody>
                  <CForm>
                    <h1>OTP</h1>
                    <p className="text-body-secondary">Enter OTP here</p>
                    
                    {/* Conditionally render input fields */}
                   {loginType === 'email' && (
                    <>
                      <CInputGroup className="mb-3">
                        <CInputGroupText>
                          <CIcon icon={cilUser} />
                        </CInputGroupText>
                        <CFormInput
                          type="text"
                          placeholder="OTP"
                          autoComplete="otp"
                        />
                      </CInputGroup>
                    
                    </>
                  )}
                                   {loginType === 'phone' && (
                    <CInputGroup className="mb-3">
                      <CInputGroupText>📱</CInputGroupText>
                      <CFormInput
                        type="tel"
                        placeholder="Phone Number"
                        autoComplete="tel"
                      />
                    </CInputGroup>
                  )}

                    <CRow>
                      <CCol xs={6}>
                        <CButton
                          color={loginType === 'email' ? 'primary' : 'secondary'}
                          className="px-4"
                          onClick={() => setLoginType('email')}
                        >
                          Enter OTP
                        </CButton>
                      </CCol>
                     
                    </CRow>

                  </CForm>
                </CCardBody>
              </CCard>
           
            </CCardGroup>
          </CCol>
        </CRow>
      </CContainer>
    </div>
  )
}

export default Otp