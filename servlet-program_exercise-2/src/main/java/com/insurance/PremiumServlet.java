package com.insurance;

import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;

public class PremiumServlet extends HttpServlet {

    protected void doPost(HttpServletRequest request,
                          HttpServletResponse response)
                          throws ServletException, IOException {

        response.setContentType("text/html;charset=UTF-8");

        PrintWriter out = response.getWriter();

        int age = Integer.parseInt(request.getParameter("age"));
        String policyType = request.getParameter("policyType");

        double premium = 0;

        // Premium Calculation

        if(policyType.equals("health")) {

            if(age < 25)
                premium = 5000;
            else if(age <= 40)
                premium = 8000;
            else
                premium = 12000;
        }

        else if(policyType.equals("vehicle")) {

            if(age < 25)
                premium = 4000;
            else if(age <= 40)
                premium = 6000;
            else
                premium = 9000;
        }

        else if(policyType.equals("life")) {

            if(age < 25)
                premium = 7000;
            else if(age <= 40)
                premium = 10000;
            else
                premium = 15000;
        }

        out.println("<html><body style='font-family:Arial;'>");

        out.println("<h2>Insurance Premium Details</h2>");

        out.println("<p><b>Age:</b> " + age + "</p>");

        out.println("<p><b>Policy Type:</b> "
                    + policyType + "</p>");

        out.println("<p><b>Calculated Premium:</b> ₹"
                    + premium + "</p>");

        out.println("<br><a href='index.html'>Go Back</a>");

        out.println("<div style='text-align:center; padding: 20px; background-color: #1e3a8a; color: white; position: fixed; bottom: 0; width: 100%; left: 0; font-family: Arial;'>");
        out.println("INSURANCE-MANAGEMENT-SYSTEM || 24071A05M1 || Thurupati Renu Maneesh");
        out.println("</div>");

        out.println("</body></html>");
    }
}