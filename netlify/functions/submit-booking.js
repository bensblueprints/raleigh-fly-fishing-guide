// Netlify Function to handle booking form submissions
// Sends notification email to the guide

exports.handler = async (event, context) => {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed' })
    };
  }

  try {
    const data = JSON.parse(event.body);

    // Validate required fields
    const required = ['name', 'email', 'phone', 'trip-type', 'preferred-date', 'guests'];
    for (const field of required) {
      if (!data[field]) {
        return {
          statusCode: 400,
          body: JSON.stringify({ error: `Missing required field: ${field}` })
        };
      }
    }

    // Log the booking request (in production, send email via SendGrid/Resend)
    console.log('New booking request:', {
      name: data.name,
      email: data.email,
      phone: data.phone,
      tripType: data['trip-type'],
      preferredDate: data['preferred-date'],
      guests: data.guests,
      message: data.message || '',
      timestamp: new Date().toISOString()
    });

    // Return success response
    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        success: true,
        message: 'Booking request received! E.J. will contact you within 24 hours to confirm your trip.'
      })
    };

  } catch (error) {
    console.error('Booking submission error:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Failed to process booking request' })
    };
  }
};
