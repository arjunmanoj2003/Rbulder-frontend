import * as React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import { useState } from 'react';
import { addResumeAPI } from '../services/allAPIs';
import Swal from 'sweetalert2'
const steps = [
  'Basic Information',
  'Contact Details',
  'Education details',
  'Work Experience',
  'Skills & Certifications',
  'Review and Submit'
];

const Steps = ({ formData, setFormData,setIsFinished }) => {

  console.log(formData);

  //destructuring
  const { personalData, education, experience, skills, summary } = formData


  const [inputSkill, setInputSkill] = useState("");  // ✅ FIXED

  const suggestions = ["React", "Angular", "MongoDb", "NodeJS"];
  const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set());
  const [skill, setSkill] = React.useState("");

  const isStepOptional = (step) => {
    return step === 1;
  };

  const isStepSkipped = (step) => {
    return skipped.has(step);
  };

  const handleNext = () => {
    let newSkipped = skipped;
    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped(newSkipped);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSkip = () => {
    if (!isStepOptional(activeStep)) {
      throw new Error("You can't skip a step that isn't optional.");
    }
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped((prevSkipped) => {
      const newSkipped = new Set(prevSkipped.values());
      newSkipped.add(activeStep);
      return newSkipped;
    });
  };

  const handleReset = () => {
    setActiveStep(0);
  };



  // Step content
  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <div>
            <h3>Personal Details</h3>
            <div className="d-flex row p-3">
              <TextField
                id="standard-basic"
                label="Full Name"
                variant="standard"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    personalData: {
                      ...formData.personalData,
                      name: e.target.value,
                    },
                  })
                }
                value={formData.personalData.name}
              />
              <TextField
                id="standard-basic"
                label="Job Title"
                variant="standard"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    personalData: {
                      ...formData.personalData,
                      jobTitle: e.target.value,
                    },
                  })
                }
                value={formData.personalData.jobTitle}
              />
              <TextField
                id="standard-basic"
                label="Location"
                variant="standard"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    personalData: {
                      ...formData.personalData,
                      location: e.target.value,
                    },
                  })
                }
                value={formData.personalData.location}
              />
            </div>
          </div>
        );

      case 1:
        return (
          <div>
            <h3>Contact Details</h3>
            <div className="d-flex row p-3">
              <TextField
                id="standard-basic"
                label="Email"
                variant="standard"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    personalData: {
                      ...formData.personalData,
                      email: e.target.value,
                    },
                  })
                }
                value={formData.personalData.email}
              />
              <TextField
                id="standard-basic"
                label="Phone number"
                variant="standard"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    personalData: {
                      ...formData.personalData,
                      phoneNumber: e.target.value,
                    },
                  })
                }
                value={formData.personalData.phoneNumber}
              />
              <TextField
                id="standard-basic"
                label="GitHub profile Link"
                variant="standard"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    personalData: {
                      ...formData.personalData,
                      gitHub: e.target.value,
                    },
                  })
                }
                value={formData.personalData.gitHub}
              />
              <TextField
                id="standard-basic"
                label="LinkedIn profile Link"
                variant="standard"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    personalData: {
                      ...formData.personalData,
                      linkedin: e.target.value,
                    },
                  })
                }
                value={formData.personalData.linkedin}
              />
              <TextField
                id="standard-basic"
                label="Portfolio Link"
                variant="standard"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    personalData: {
                      ...formData.personalData,
                      portfolio: e.target.value,
                    },
                  })
                }
                value={formData.personalData.portfolio}
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div>
            <h3>Education Details</h3>
            <div className="d-flex row p-3">
              <TextField
                id="standard-basic"
                label="Course name"
                variant="standard"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    education: {
                      ...formData.education,
                      course: e.target.value,
                    },
                  })
                }
                value={formData.education.course}
              />
              <TextField
                id="standard-basic"
                label="College name"
                variant="standard"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    education: {
                      ...formData.education,
                      college: e.target.value,
                    },
                  })
                }
                value={formData.education.college}
              />
              <TextField
                id="standard-basic"
                label="University"
                variant="standard"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    education: {
                      ...formData.education,
                      university: e.target.value,
                    },
                  })
                }
                value={formData.education.university}
              />
              <TextField
                id="standard-basic"
                label="Year of passout"
                variant="standard"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    education: {
                      ...formData.education,
                      year: e.target.value,
                    },
                  })
                }
                value={formData.education.year}
              />
            </div>
          </div>
        );

      case 3:
        return (
          <div>
            <h3>Professional Details</h3>
            <div className="d-flex row p-3">
              <TextField
                id="standard-basic"
                label="Job or Internship"
                variant="standard"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    experience: {
                      ...formData.experience,
                      jobRole: e.target.value,
                    },
                  })
                }
                value={formData.experience.jobRole}
              />
              <TextField
                id="standard-basic"
                label="Company name"
                variant="standard"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    experience: {
                      ...formData.experience,
                      company: e.target.value,
                    },
                  })
                }
                value={formData.experience.company}
              />
              <TextField
                id="standard-basic"
                label="Location"
                variant="standard"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    experience: {
                      ...formData.experience,
                      location: e.target.value,
                    },
                  })
                }
                value={formData.experience.location}
              />
              <TextField
                id="standard-basic"
                label="Duration"
                variant="standard"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    experience: {
                      ...formData.experience,
                      duration: e.target.value,
                    },
                  })
                }
                value={formData.experience.duration}
              />
            </div>
          </div>
        );

      case 4:
        return (
          <div>
            <h3>Skills</h3>
            <Box sx={{ width: "100%" }}>
              <Stack spacing={2}>
                <TextField
                  id="standard-basic"
                  label="Add Skill"
                  variant="standard"
                  value={inputSkill}
                  onChange={e => setInputSkill(e.target.value)}
                />
                <Button
                  onClick={() => addSkill(inputSkill)}
                  variant="text"
                  sx={{ maxWidth: "40px" }}
                >
                  Add
                </Button>
              </Stack>
              <div>
                <h5>Suggestion</h5>
                {suggestions.map((item, index) => (
                  <Button onClick={() => addSkill(item)}

                    variant="outlined"
                    size="small"
                    className='me-3 my-4'
                  >{item}
                  </Button>
                ))}


              </div>
              <div>
                <h5>Added skills:</h5>
                {
                  skills.length > 0 ? skills.map((item) => (
                    <span className="btn btn-primary me-3 mt-2">
                      {item}
                      <button

                        className="btn text-light ms-2"
                        onClick={() => handleRemoveSkill(item)}
                      >
                        X
                      </button>
                    </span>
                  )) : ""
                }
              </div>

            </Box>
          </div>
        );

      case 5:
        return (
          <div>
            <h3>Professional summary</h3>
            <div className="d-flex row p-3">
              <TextField
                onChange={e => setFormData({ ...formData, summary: e.target.value })}
                value={formData.summary}
                id="standard-multiline-static"
                label="Write a short summary of yourself"
                multiline
                rows={4}

                variant="standard"
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const addSkill = (skill) => {
    console.log(skill);
    //check skill already exist
    if (formData.skills.includes(skill)) {
      alert("skill already exist")
    } else {
      //Add new skill to form data
      setFormData(data => ({ ...data, skills: [...data.skills, skill] }))
    }

  }
  const handleAddresume = async () => {
    try {
      const result = await addResumeAPI(formData)
      console.log(result);
      Swal.fire({
        title: 'Success!',
        text: 'Resume Created Succeessfully',
        icon: 'Sucess',
        confirmButtonText: 'Back'
      })
      setIsFinished(true)

    } catch (err) {
      console.log("Error" + err);

    }
  }
  const handleRemoveSkill = (item) => {
    setFormData({ ...formData, skills: skills.filter(skill => skill !== item) })
  }
  return (
    <div>
      <Box sx={{ width: "100%" }}>
        <Stepper activeStep={activeStep}>
          {steps.map((label, index) => {
            const stepProps = {};
            const labelProps = {};
            if (isStepSkipped(index)) {
              stepProps.completed = false;
            }
            return (
              <Step key={label} {...stepProps}>
                <StepLabel {...labelProps}>{label}</StepLabel>
              </Step>
            );
          })}
        </Stepper>
        {activeStep === steps.length ? (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>
              All steps completed - you're finished
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
              <Box sx={{ flex: "1 1 auto" }} />
              <Button onClick={handleReset}>Reset</Button>
            </Box>
          </React.Fragment>
        ) : (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>
              Step {activeStep + 1}
            </Typography>
            <Box>{renderStepContent(activeStep)}</Box>
            <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
              <Button
                color="inherit"
                disabled={activeStep === 0}
                onClick={handleBack}
                sx={{ mr: 1 }}
              >
                Back
              </Button>
              <Box sx={{ flex: "1 1 auto" }} />
              {isStepOptional(activeStep) && (
                <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                  Skip
                </Button>
              )}
              <Button>
                {activeStep === steps.length - 1 ? (
                  <Button onClick={handleAddresume}>Finish</Button>
                ) : (
                  <Button onClick={handleNext}>Next</Button>
                )}

              </Button>

              \
            </Box>
          </React.Fragment>
        )}
      </Box>
    </div>
  );
};

export default Steps;

