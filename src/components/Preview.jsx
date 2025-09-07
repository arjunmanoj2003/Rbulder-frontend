import { Button, Divider, Link, Stack } from '@mui/material'
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import { RiFileDownloadLine } from "react-icons/ri";

import Typography from '@mui/material/Typography';

import { FaHistory } from "react-icons/fa";
import Edit from './Edit';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { addResumeHistoryAPI } from '../services/allAPIs';
import { useState } from 'react';

const Preview = ({ formData, setFormData }) => {
  const [resumeId, setResumeId] = useState("")
  console.log(formData);

  const { personalData, education, experience, skills, summary, id } = formData

  const [downloadStatus, setDownloadStatus] = useState(false)
const[updateData,setUpdateData]=useState(false)//to pass updated data from child to parent
  const downloadPDF = async () => {
    const input = document.getElementById("result")//to get tag with id result
    const canvas = await html2canvas(input, { scale: 2 })
    const imageData = canvas.toDataURL('image/png')//convert canvas into image URL

    const pdf = new jsPDF("p", "mm", 'a4')
    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width
    pdf.addImage(imageData, 'PNG', 0, 0, pdfWidth, pdfHeight)
    pdf.save('resume.pdf')
    try {
      const result = await addResumeHistoryAPI(formData)
      // console.log(result);
      setResumeId(result.data.id)
      setDownloadStatus(true)
    } catch (err) {
      console.log(err);
    }


  }
  console.log(resumeId);
const handleUpdateData=(data)=>{
  setUpdateData(data);
}
  return (
    <div>

      <Stack direction="row" spacing={2} sx={{
        justifyContent: "flex-end", alignItems: "center",
      }}
      >

        {
          downloadStatus ?
            <Stack direction={"row"}>
              <Button onClick={downloadPDF}>{" "}<RiFileDownloadLine className='fs-3' /></Button>
              <Edit resumeId={resumeId} onUpdate={handleUpdateData} />
              <Link href={'./history'}><Button><FaHistory className='fs-3' />{""}</Button></Link>
            </Stack>
            :
            <Button onClick={downloadPDF}>{""}<RiFileDownloadLine className='fs-3' /></Button>
        }
      </Stack>
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          '& > :not(style)': {
            m: 1,
            width: 700,
            height: 700,
            p: 5,
            mt: 5,
            borderRadius: 2,
          },
        }}
      >
        <Paper elevation={7} id="result" >
          {
            updateData? 
            <Typography variant="h3" component="h3" align='center'>
              {updateData.personalData.name}
            </Typography>:
            
            <Typography variant="h3" component="h3" align='center'>
              {formData.personalData.name}
            </Typography>
          }
          
          <Typography variant="subtitle1" color="#5f97f7ff" align='center'>
            {formData.personalData.jobTitle}
          </Typography>
          <Typography variant='body2' align='center' mb={3}>
            {formData.personalData.email}| {formData.personalData.phoneNumber}| {formData.personalData.location}
          </Typography>
          <Typography variant='body2' align='center' mb={3}>
            <Link href={formData.personalData.gitHub} target="_blank">Github</Link> |
            <Link href={formData.personalData.linkedin} target="_blank"> Linkedin</Link> |
            <Link href={formData.personalData.portfolio} target="_blank"> Portfolio</Link> |
          </Typography>
          {/* Summary*/}
          <Divider>Summary</Divider>
          <Typography mb={3}>{formData.summary}</Typography>
          {/*Education*/}
          <Divider>Education</Divider>
          <Typography variant='h3' align='center' mb={4}> {formData.education.course}</Typography>
          <Typography variant='body2' align='center'>{formData.education.college} |  {formData.education.university}| {formData.education.year}</Typography>

          {/*Professional Experience*/}
          <Divider>Professional Experience</Divider>
          <Typography variant='h3' align='center' mb={4}>{formData.experience.jobRole}</Typography>
          <Typography variant='body2' align='center'>{formData.experience.company} | {formData.experience.location} | {formData.experience.duration}</Typography>
          {/*Skills */}
          <Divider>Skills</Divider>
          <Stack direction={'row'} justifyContent="space-evenly" sx={{ flexWrap: "wrap" }} spacing={{ xs: 1, sm: 2 }}>
            {
              skills.map(item => (
                <div className='mt-3'>
                  <Button variant='contained'>{item}</Button>
                </div>
              ))
            }

          </Stack>
        </Paper>
      </Box>
    </div>
  )
}

export default Preview