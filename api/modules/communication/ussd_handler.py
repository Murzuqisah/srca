from datetime import datetime
from typing import Dict, List

from services.sms_service import sms_service


class USSDHandler:
    """Handle USSD interactions for connectivity reporting"""

    def __init__(self):
        self.session_data = {}  # In production, use Redis
        self.menu_structure = {
            "main": {
                "text": (
                    "CON Welcome to SRCA Connectivity Report\n"
                    "1. Report Network Issue\n2. Check Area Status\n"
                    "3. Get Network Tips\n4. Emergency Report"
                ),
                "options": {
                    "1": "report_issue",
                    "2": "area_status",
                    "3": "network_tips",
                    "4": "emergency",
                },
            },
            "report_issue": {
                "text": (
                    "CON Select Issue Type:\n1. No Signal\n2. Slow Internet\n"
                    "3. High Data Cost\n4. Network Outage\n5. Poor Call Quality"
                ),
                "options": {
                    "1": "no_signal",
                    "2": "slow_internet",
                    "3": "high_cost",
                    "4": "outage",
                    "5": "poor_calls",
                },
            },
            "area_status": {
                "text": (
                    "CON Area Status Check:\n1. Current Network Status\n"
                    "2. Best Provider Now\n3. Peak Usage Times\n4. Recent Outages"
                ),
                "options": {
                    "1": "current_status",
                    "2": "best_provider",
                    "3": "peak_times",
                    "4": "recent_outages",
                },
            },
            "network_tips": {
                "text": (
                    "CON Network Optimization:\n1. Best Signal Locations\n"
                    "2. Data Saving Tips\n3. Speed Test Guide\n4. Troubleshooting"
                ),
                "options": {
                    "1": "signal_locations",
                    "2": "data_tips",
                    "3": "speed_test",
                    "4": "troubleshooting",
                },
            },
        }

    async def handle_ussd_request(
        self, phone_number: str, session_id: str, text: str
    ) -> Dict:
        """Process USSD request and return appropriate response"""
        try:
            # Initialize session if new
            if session_id not in self.session_data:
                self.session_data[session_id] = {
                    "phone_number": phone_number,
                    "started_at": datetime.utcnow(),
                    "current_menu": "main",
                    "user_data": {},
                }

            session = self.session_data[session_id]

            # Handle input based on current state
            if text == "":
                # Initial request
                return self._get_menu_response("main")

            # Parse user input
            response = await self._process_user_input(session, text)

            return response

        except Exception as e:
            return {
                "response": (
                    "END Service temporarily unavailable. " "Please try again later."
                ),
                "error": str(e),
            }

    async def _process_user_input(self, session: Dict, text: str) -> Dict:
        """Process user input based on current menu state"""
        input_parts = text.split("*")
        if input_parts:
            current_input = input_parts[-1]
        else:
            current_input = ""

        # Handle main menu selection
        if len(input_parts) == 1:
            return await self._handle_main_menu(session, current_input)

        # Handle sub-menu selections
        elif len(input_parts) == 2:
            return await self._handle_sub_menu(session, input_parts[0], current_input)

        # Handle issue reporting
        elif len(input_parts) >= 3:
            return await self._handle_issue_reporting(session, input_parts)

        return {"response": "END Invalid input. Please try again by dialing *123*1#"}

    async def _handle_main_menu(self, session: Dict, selection: str) -> Dict:
        """Handle main menu selection"""
        main_menu = self.menu_structure["main"]

        if selection in main_menu["options"]:
            next_menu = main_menu["options"][selection]
            session["current_menu"] = next_menu

            if next_menu in self.menu_structure:
                return self._get_menu_response(next_menu)
            else:
                # Direct action
                return await self._execute_action(session, next_menu, selection)

        return {"response": "END Invalid option. Please try again."}

    async def _handle_sub_menu(
        self, session: Dict, main_selection: str, sub_selection: str
    ) -> Dict:
        """Handle sub-menu selection"""
        current_menu = session.get("current_menu", "main")

        if current_menu == "report_issue":
            return await self._handle_issue_report(
                session, main_selection, sub_selection
            )
        elif current_menu == "area_status":
            return await self._handle_area_status(session, sub_selection)
        elif current_menu == "network_tips":
            return await self._handle_network_tips(session, sub_selection)

        return {"response": "END Invalid selection. Please try again."}

    async def _handle_issue_report(
        self, session: Dict, main_selection: str, issue_type: str
    ) -> Dict:
        """Handle connectivity issue reporting"""
        issue_map = {
            "1": "No Signal",
            "2": "Slow Internet",
            "3": "High Data Cost",
            "4": "Network Outage",
            "5": "Poor Call Quality",
        }

        if issue_type in issue_map:
            issue_name = issue_map[issue_type]

            # Store report
            await self._store_connectivity_report(session, issue_name)

            # Send confirmation SMS
            await self._send_confirmation_sms(session["phone_number"], issue_name)

            return {
                "response": (
                    f"END Thank you! Your '{issue_name}' report has been recorded. "
                    f"We'll investigate and send updates via SMS. "
                    f"Report ID: {session['started_at'].strftime('%Y%m%d%H%M')}"
                )
            }

        return {"response": "END Invalid issue type. Please try again."}

    async def _handle_area_status(self, session: Dict, selection: str) -> Dict:
        """Handle area status requests"""
        status_responses = {
            "1": (
                "END Current Status: GOOD signal in your area. "
                "Last updated 1 hour ago. Safaricom: Excellent, Airtel: Good."
            ),
            "2": (
                "END Best Provider: Safaricom 4G recommended for your location. "
                "Strongest signal between 6-10 AM."
            ),
            "3": (
                "END Peak Times: Avoid 12-2 PM and 6-9 PM for best speeds. "
                "Optimal usage: 6-9 AM and 10 PM-12 AM."
            ),
            "4": (
                "END Recent Outages: No major outages in last 24 hours. "
                "Minor Airtel disruption resolved at 2 PM today."
            ),
        }

        return {"response": status_responses.get(selection, "END Invalid selection.")}

    async def _handle_network_tips(self, session: Dict, selection: str) -> Dict:
        """Handle network optimization tips"""
        tip_responses = {
            "1": (
                "END Signal Tips: Move to higher ground or near windows. "
                "Avoid basements. Main road areas have strongest signal."
            ),
            "2": (
                "END Data Saving: Use WiFi when available. "
                "Compress images before sending. Use data-light apps during peak hours."
            ),
            "3": (
                "END Speed Test: Visit fast.com or use *544# for Safaricom. "
                "Test at different times and locations for best results."
            ),
            "4": (
                "END Troubleshooting: Restart phone, check network settings, "
                "remove/reinsert SIM card. Call 100 for Safaricom support."
            ),
        }

        return {"response": tip_responses.get(selection, "END Invalid selection.")}

    async def _handle_issue_reporting(
        self, session: Dict, input_parts: List[str]
    ) -> Dict:
        """Handle detailed issue reporting with location"""
        if len(input_parts) >= 3:
            # Collect additional details
            return {
                "response": "CON Please describe your location:\n"
                "1. Near main road\n"
                "2. Village center\n"
                "3. Rural/remote area\n"
                "4. School/hospital\n"
                "5. Market area"
            }

        return {"response": "END Report submitted successfully. Thank you!"}

    def _get_menu_response(self, menu_name: str) -> Dict:
        """Get menu response text"""
        if menu_name in self.menu_structure:
            return {"response": self.menu_structure[menu_name]["text"]}

        return {"response": "END Menu not found. Please try again."}

    async def _store_connectivity_report(self, session: Dict, issue_type: str):
        """Store connectivity report in database"""
        report_data = {
            "phone_number": session["phone_number"],
            "issue_type": issue_type,
            "reported_at": datetime.utcnow(),
            "session_id": session.get("session_id"),
            "source": "ussd",
            "status": "new",
        }

        # In production, store in database
        # await db.ussd_reports.insert_one(report_data)

        print(f"Stored report: {report_data}")

    async def _send_confirmation_sms(self, phone_number: str, issue_type: str):
        """Send SMS confirmation for report"""
        message = (
            f"SRCA: Your '{issue_type}' report received. "
            "We're investigating. Updates will follow. Thank you!"
        )

        try:
            await sms_service.send_sms([phone_number], message)
        except Exception as e:
            print(f"Failed to send confirmation SMS: {e}")

    async def _execute_action(self, session: Dict, action: str, selection: str) -> Dict:
        """Execute direct actions"""
        if action == "emergency":
            await self._handle_emergency_report(session)
            return {
                "response": (
                    "END EMERGENCY report logged. Immediate response team "
                    "notified. SMS with contact details sent. Stay safe!"
                )
            }

        return {"response": "END Action completed."}

    async def _handle_emergency_report(self, session: Dict):
        """Handle emergency connectivity reports"""
        emergency_data = {
            "phone_number": session["phone_number"],
            "type": "emergency_connectivity",
            "reported_at": datetime.utcnow(),
            "priority": "high",
            "status": "urgent",
        }

        # Store emergency report
        print(f"EMERGENCY REPORT: {emergency_data}")

        # Send emergency SMS
        emergency_message = (
            "SRCA EMERGENCY: Your connectivity emergency logged. "
            "Response team notified. Emergency contact: +254700000000. "
            "Alternative networks: Try Airtel if Safaricom fails."
        )

        await sms_service.send_sms([session["phone_number"]], emergency_message)


ussd_handler = USSDHandler()
