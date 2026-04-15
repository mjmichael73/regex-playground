// Common patterns and sample data

const CommonPatterns = {
    email: {
        pattern: '[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}',
        testString: 'Contact: john@example.com, jane.doe@company.co.uk, admin@test.org',
        flags: 'g'
    },
    phone: {
        pattern: '^(?:(?:\\+|00)?\\d{1,3}[-\\.\\s]?)?\\(?\\d{1,4}\\)?[-\\.\\s]?\\d{1,4}[-\\.\\s]?\\d{1,9}$',
        testString: '+1-555-0123\n(555) 123-4567\n+44-20-7123-4567',
        flags: 'gm'
    },
    url: {
        pattern: 'https?://[^\\s/$.?#].[^\\s]*',
        testString: 'Visit https://example.com or http://test.org/path?query=value',
        flags: 'g'
    },
    ipv4: {
        pattern: '\\b\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\b',
        testString: 'Servers: 192.168.1.1, 10.0.0.1, 172.16.0.1',
        flags: 'g'
    },
    hexColor: {
        pattern: '#?([a-f0-9]{6}|[a-f0-9]{3})\\b',
        testString: 'Colors: #ff5733, #f57, abc123, #000000',
        flags: 'gi'
    },
    date: {
        pattern: '\\d{4}-\\d{2}-\\d{2}',
        testString: 'Dates: 2024-01-15, 2023-12-31, 2022-06-01',
        flags: 'g'
    }
};

const SampleText = `Contact us at support@example.com or sales@company.org
You can also reach admin@test.co.uk for assistance.
Phone: +1-555-0123 or +44-20-7123-4567

Visit our website: https://example.com
Or check out: http://blog.example.com/posts

Server IPs: 192.168.1.1, 10.0.0.1
Colors: #ff5733, #3498db, #2ecc71

Dates: 2024-01-15, 2023-12-31, 2022-06-01`;