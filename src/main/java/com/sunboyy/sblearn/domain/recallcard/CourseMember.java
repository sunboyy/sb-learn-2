package com.sunboyy.sblearn.domain.recallcard;

import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.MapsId;

import com.sunboyy.sblearn.domain.user.User;

import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@NoArgsConstructor(access = AccessLevel.PACKAGE)
@Entity
public class CourseMember {
	@EmbeddedId
	private CourseMemberKey id;

	@Getter
	@Setter
	@ManyToOne
	@MapsId("courseId")
	private Course course;

	@Getter
	@Setter
	@ManyToOne
	@MapsId("userId")
	private User user;

	public CourseMember(Course course, User user) {
		this.id = new CourseMemberKey(course.getId(), user.getId());
		this.course = course;
		this.user = user;
	}
}
