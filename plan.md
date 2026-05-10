## Plan: Maxwell gh multiple data bundles

The goal of this project is to customize the existing application to include features for custom pricing, agent buying, a "Become Agent" section, updated contact information, and a new application name.

**1. Application Name Change:**
   - Update the application title to "Maxwell gh multiple data bundles". This will likely involve modifying the `index.html` file.

**2. Pricing and Agent Functionality:**
   - **Target Files:** `src/pages/Dashboard.tsx` and `src/components/BundleSection.tsx`.
   - **Changes:**
     - Implement UI elements and logic for users to set custom prices for data/airtime bundles.
     - Add functionality for agents to purchase bundles.
     - Integrate a "Become Agent" section or link.

**3. Contact Information Update:**
   - **Target File:** `src/components/Footer.tsx`.
   - **Change:** Update the WhatsApp contact number to "+233256422500".

**4. Verification:**
   - Ensure that the core functionalities (authentication, basic bundling, navigation) remain intact after the changes.
   - Validate the build after all modifications are complete.
