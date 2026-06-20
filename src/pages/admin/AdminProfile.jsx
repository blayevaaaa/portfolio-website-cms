import { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { usePageTitle } from '../../hooks/usePageTitle';

export default function AdminProfile() {
    usePageTitle('Edit Profile');
    const { profile, home, about, contact, cv, updateProfile } = useAppContext();
    const [form, setForm] = useState(() => ({
        profile,
        home,
        about,
        contact,
        cv,
    }));

    const handleSubmit = (e) => {
        e.preventDefault();
        updateProfile(form);
    };

    return (
        <div>
            <header className="admin-page-header">
                <h1>Site Content</h1>
                <p>Edit the public name, page copy, and CV summary.</p>
            </header>

            <form className="admin-form" onSubmit={handleSubmit}>
                <h3>Profile</h3>
                <div className="row g-3">
                    <div className="col-md-6">
                        <label htmlFor="fullName">Name</label>
                        <input
                            id="fullName"
                            value={form.profile.fullName}
                            onChange={(e) =>
                                setForm({ ...form, profile: { ...form.profile, fullName: e.target.value } })
                            }
                            required
                        />
                    </div>
                    <div className="col-md-6">
                        <label htmlFor="title">Title</label>
                        <input
                            id="title"
                            value={form.profile.title}
                            onChange={(e) =>
                                setForm({ ...form, profile: { ...form.profile, title: e.target.value } })
                            }
                            required
                        />
                    </div>
                    <div className="col-md-6">
                        <label htmlFor="location">Location</label>
                        <input
                            id="location"
                            value={form.profile.location}
                            onChange={(e) =>
                                setForm({ ...form, profile: { ...form.profile, location: e.target.value } })
                            }
                            required
                        />
                    </div>
                    <div className="col-md-6">
                        <label htmlFor="website">Website</label>
                        <input
                            id="website"
                            value={form.profile.website}
                            onChange={(e) =>
                                setForm({ ...form, profile: { ...form.profile, website: e.target.value } })
                            }
                            required
                        />
                    </div>
                    <div className="col-md-6">
                        <label htmlFor="email">Email</label>
                        <input
                            id="email"
                            type="email"
                            value={form.profile.email}
                            onChange={(e) =>
                                setForm({ ...form, profile: { ...form.profile, email: e.target.value } })
                            }
                            required
                        />
                    </div>
                    <div className="col-md-6">
                        <label htmlFor="phone">Phone</label>
                        <input
                            id="phone"
                            value={form.profile.phone}
                            onChange={(e) =>
                                setForm({ ...form, profile: { ...form.profile, phone: e.target.value } })
                            }
                            required
                        />
                    </div>
                    <div className="col-md-6">
                        <label htmlFor="heroImageUrl">Home Image URL</label>
                        <input
                            id="heroImageUrl"
                            value={form.profile.heroImageUrl}
                            onChange={(e) =>
                                setForm({ ...form, profile: { ...form.profile, heroImageUrl: e.target.value } })
                            }
                            required
                        />
                    </div>
                    <div className="col-md-6">
                        <label htmlFor="aboutImageUrl">About Image URL</label>
                        <input
                            id="aboutImageUrl"
                            value={form.profile.aboutImageUrl}
                            onChange={(e) =>
                                setForm({ ...form, profile: { ...form.profile, aboutImageUrl: e.target.value } })
                            }
                            required
                        />
                    </div>
                    <div className="col-12">
                        <label htmlFor="cvSummary">CV Summary</label>
                        <textarea
                            id="cvSummary"
                            rows="4"
                            value={form.cv.summary}
                            onChange={(e) => setForm({ ...form, cv: { summary: e.target.value } })}
                            required
                        />
                    </div>
                </div>

                <h3>Home Page</h3>
                <div className="row g-3">
                    <div className="col-md-6">
                        <label htmlFor="heroEyebrow">Hero Eyebrow</label>
                        <input
                            id="heroEyebrow"
                            value={form.home.heroEyebrow}
                            onChange={(e) =>
                                setForm({ ...form, home: { ...form.home, heroEyebrow: e.target.value } })
                            }
                            required
                        />
                    </div>
                    <div className="col-md-6">
                        <label htmlFor="heroTitlePrefix">Hero Title Prefix</label>
                        <input
                            id="heroTitlePrefix"
                            value={form.home.heroTitlePrefix}
                            onChange={(e) =>
                                setForm({ ...form, home: { ...form.home, heroTitlePrefix: e.target.value } })
                            }
                            required
                        />
                    </div>
                    <div className="col-12">
                        <label htmlFor="heroText">Hero Text</label>
                        <textarea
                            id="heroText"
                            rows="3"
                            value={form.home.heroText}
                            onChange={(e) => setForm({ ...form, home: { ...form.home, heroText: e.target.value } })}
                            required
                        />
                    </div>
                    <div className="col-md-6">
                        <label htmlFor="aboutHeading">About Heading</label>
                        <input
                            id="aboutHeading"
                            value={form.home.aboutHeading}
                            onChange={(e) =>
                                setForm({ ...form, home: { ...form.home, aboutHeading: e.target.value } })
                            }
                            required
                        />
                    </div>
                    <div className="col-md-6">
                        <label htmlFor="featuredTitle">Featured Title</label>
                        <input
                            id="featuredTitle"
                            value={form.home.featuredTitle}
                            onChange={(e) =>
                                setForm({ ...form, home: { ...form.home, featuredTitle: e.target.value } })
                            }
                            required
                        />
                    </div>
                    <div className="col-12">
                        <label htmlFor="aboutText">About Text</label>
                        <textarea
                            id="aboutText"
                            rows="3"
                            value={form.home.aboutText}
                            onChange={(e) => setForm({ ...form, home: { ...form.home, aboutText: e.target.value } })}
                            required
                        />
                    </div>
                    <div className="col-md-6">
                        <label htmlFor="featuredText">Featured Text</label>
                        <textarea
                            id="featuredText"
                            rows="3"
                            value={form.home.featuredText}
                            onChange={(e) =>
                                setForm({ ...form, home: { ...form.home, featuredText: e.target.value } })
                            }
                            required
                        />
                    </div>
                    <div className="col-md-6">
                        <label htmlFor="ctaTitle">CTA Title</label>
                        <input
                            id="ctaTitle"
                            value={form.home.ctaTitle}
                            onChange={(e) => setForm({ ...form, home: { ...form.home, ctaTitle: e.target.value } })}
                            required
                        />
                    </div>
                    <div className="col-12">
                        <label htmlFor="ctaText">CTA Text</label>
                        <textarea
                            id="ctaText"
                            rows="2"
                            value={form.home.ctaText}
                            onChange={(e) => setForm({ ...form, home: { ...form.home, ctaText: e.target.value } })}
                            required
                        />
                    </div>
                </div>

                <h3>About Page</h3>
                <div className="row g-3">
                    <div className="col-md-6">
                        <label htmlFor="aboutHeadingPage">Heading</label>
                        <input
                            id="aboutHeadingPage"
                            value={form.about.heading}
                            onChange={(e) => setForm({ ...form, about: { ...form.about, heading: e.target.value } })}
                            required
                        />
                    </div>
                    <div className="col-md-6">
                        <label htmlFor="aboutSubtitle">Subtitle</label>
                        <input
                            id="aboutSubtitle"
                            value={form.about.subtitle}
                            onChange={(e) =>
                                setForm({ ...form, about: { ...form.about, subtitle: e.target.value } })
                            }
                            required
                        />
                    </div>
                    <div className="col-md-6">
                        <label htmlFor="bioHeading">Bio Heading</label>
                        <input
                            id="bioHeading"
                            value={form.about.bioHeading}
                            onChange={(e) => setForm({ ...form, about: { ...form.about, bioHeading: e.target.value } })}
                            required
                        />
                    </div>
                    <div className="col-md-6">
                        <label htmlFor="backgroundHeading">Background Heading</label>
                        <input
                            id="backgroundHeading"
                            value={form.about.backgroundHeading}
                            onChange={(e) =>
                                setForm({ ...form, about: { ...form.about, backgroundHeading: e.target.value } })
                            }
                            required
                        />
                    </div>
                    <div className="col-12">
                        <label htmlFor="bioParagraph1">Bio Paragraph 1</label>
                        <textarea
                            id="bioParagraph1"
                            rows="2"
                            value={form.about.bioParagraph1}
                            onChange={(e) =>
                                setForm({ ...form, about: { ...form.about, bioParagraph1: e.target.value } })
                            }
                            required
                        />
                    </div>
                    <div className="col-12">
                        <label htmlFor="bioParagraph2">Bio Paragraph 2</label>
                        <textarea
                            id="bioParagraph2"
                            rows="2"
                            value={form.about.bioParagraph2}
                            onChange={(e) =>
                                setForm({ ...form, about: { ...form.about, bioParagraph2: e.target.value } })
                            }
                            required
                        />
                    </div>
                    <div className="col-12">
                        <label htmlFor="bioParagraph3">Bio Paragraph 3</label>
                        <textarea
                            id="bioParagraph3"
                            rows="2"
                            value={form.about.bioParagraph3}
                            onChange={(e) =>
                                setForm({ ...form, about: { ...form.about, bioParagraph3: e.target.value } })
                            }
                            required
                        />
                    </div>
                </div>

                <h3>Contact Page</h3>
                <div className="row g-3">
                    <div className="col-md-6">
                        <label htmlFor="contactHeading">Heading</label>
                        <input
                            id="contactHeading"
                            value={form.contact.heading}
                            onChange={(e) =>
                                setForm({ ...form, contact: { ...form.contact, heading: e.target.value } })
                            }
                            required
                        />
                    </div>
                    <div className="col-12">
                        <label htmlFor="contactSubtitle">Subtitle</label>
                        <textarea
                            id="contactSubtitle"
                            rows="2"
                            value={form.contact.subtitle}
                            onChange={(e) =>
                                setForm({ ...form, contact: { ...form.contact, subtitle: e.target.value } })
                            }
                            required
                        />
                    </div>
                </div>

                <div className="admin-form__actions">
                    <button type="submit" className="btn btn-primary-custom">
                        Save Changes
                    </button>
                </div>
            </form>
        </div>
    );
}