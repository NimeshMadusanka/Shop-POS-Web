import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
// @mui
import { Box, Container, Typography } from '@mui/material';
import { useOutlet } from '../../contexts/OutletContext';
import { isClosedOutletId, isReportPath } from '../../config/outlets';
// hooks
import useResponsive from '../../hooks/useResponsive';
// components
import { useSettingsContext } from '../../components/settings';
//
import Main from './Main';
import Header from './header';
import NavMini from './nav/NavMini';
import NavVertical from './nav/NavVertical';
import NavHorizontal from './nav/NavHorizontal';

// ----------------------------------------------------------------------

export default function DashboardLayout() {
  const { themeLayout } = useSettingsContext();

  const isDesktop = useResponsive('up', 'lg');

  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { outletId } = useOutlet();
  const closedShopBlocked = isClosedOutletId(outletId) && !isReportPath(pathname);

  const page = closedShopBlocked ? (
    <Container sx={{ py: 8 }}>
      <Typography variant="h5" sx={{ mb: 1 }}>
        Arugam Bay is closed
      </Typography>
      <Typography color="text.secondary">
        Sales, stock, and other shop work are paused for Arugam Bay. Reports for this shop are still
        available. Choose Ahangama or Hiriketiya to continue daily work.
      </Typography>
    </Container>
  ) : (
    <Outlet />
  );

  const isNavHorizontal = themeLayout === 'horizontal';

  const isNavMini = themeLayout === 'mini';

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const renderNavVertical = <NavVertical openNav={open} onCloseNav={handleClose} />;

  if (isNavHorizontal) {
    return (
      <>
        <Header onOpenNav={handleOpen} />

        {isDesktop ? <NavHorizontal /> : renderNavVertical}

        <Main>
          {page}
        </Main>
      </>
    );
  }

  if (isNavMini) {
    return (
      <>
        <Header onOpenNav={handleOpen} />

        <Box
          sx={{
            display: { lg: 'flex' },
            minHeight: { lg: 1 },
          }}
        >
          {isDesktop ? <NavMini /> : renderNavVertical}

          <Main>
            {page}
          </Main>
        </Box>
      </>
    );
  }

  return (
    <>
      <Header onOpenNav={handleOpen} />

      <Box
        sx={{
          display: { lg: 'flex' },
          minHeight: { lg: 1 },
        }}
      >
        {renderNavVertical}

        <Main>
          {page}
        </Main>
      </Box>
    </>
  );
}
