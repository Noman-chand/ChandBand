import Button from '@mui/material/Button'
import { Link } from 'react-router-dom'
import PageHeader from '../components/common/PageHeader.jsx'

export default function NotFound() {
  return (
    <PageHeader title="This page does not exist" text="The link may be old or mistyped.">
      <Button component={Link} to="/" variant="contained" color="moon">
        Go to home
      </Button>
    </PageHeader>
  )
}
