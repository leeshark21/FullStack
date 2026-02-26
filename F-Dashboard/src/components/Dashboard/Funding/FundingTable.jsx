import React, { useContext } from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Chip from '@mui/material/Chip';

import { FundingProvider } from './FundingContext/FundingContex';



const FundingTable = () => {

  const {fundtable}= useContext(FundingProvider)



  const getStatusColor = (burnStatus) => {
    switch (burnStatus) {
      case 'On Track': return 'success';
      case 'Critical': return 'error';
      case 'Hold': return 'warning';
      default: return 'default';
    }
  };
  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom color="primary.main">
          Startup Funding Ledger
        </Typography>
        <TableContainer>
          <Table aria-label="funding table">
            <TableHead>
              <TableRow>
                <TableCell>Startup Name</TableCell>
                <TableCell>Stage</TableCell>
                <TableCell align="right">Allocated</TableCell>
                <TableCell align="right">Utilized</TableCell>
                <TableCell align="right">Remaining</TableCell>
                <TableCell align="center">Burn Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {fundtable.map((row,i) => (
                <TableRow key={i}>
                  <TableCell component="th" scope="row" sx={{ fontWeight: 500 }}>
                    {row.startupName}
                  </TableCell>
                  <TableCell>{row.stage}</TableCell>
                  <TableCell align="right">{row.allocated}</TableCell>
                  <TableCell align="right">{row.utilized}</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 'bold' }}>{row.remaining}</TableCell>
                  <TableCell align="center">
                    <Chip label={row.burnStatus} color={getStatusColor(row.burnStatus)} size="small" variant="outlined" />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );
};

export default FundingTable;
