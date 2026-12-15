// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
//! Broker Adapters shipped with Spectra.

pub mod degiro;
#[cfg(feature = "test-broker")]
pub mod test_broker;
