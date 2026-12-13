# Optical drop counting with hysteresis

A dependency-free JavaScript bench simulation for biomedical instrumentation students. A synthetic optical detector signal falls when a drop interrupts a light beam. Two thresholds (0.35 and 0.65 in arbitrary normalized units) provide hysteresis; a 120 ms minimum interval suppresses closely spaced secondary pulses. The detector starts disarmed until a clear beam is observed.

## Run

Requires Node.js. From this directory:

```sh
node drop-counter.js
```

Expected output: `5 tests passed` and `Synthetic drops in 60 seconds: 60`. The generated signal includes 60 primary pulses and 60 closely spaced secondary pulses. The tests cover pulse rejection, initial blocked beam, hysteresis, the exact minimum-gap boundary and invalid timestamps.

## Experiment

Change the minimum gap to 50 ms in the call to `countDrops(syntheticSamples(), 0.35, 0.65, 50)` and observe how the secondary pulses are counted. A long gap can also suppress real closely spaced drops. Thresholds and gap are illustrative, not calibrated hardware settings. A count over exactly 60 seconds numerically equals drops/min; shorter windows need time normalization.

## Limitations

Synthetic data only. No hardware validation, flow control, clinical alarm, or patient use. The counter cannot distinguish a real drop from any other sufficiently separated optical interruption, and assumes a stable sample clock. Do not connect this example to an infusion system.
